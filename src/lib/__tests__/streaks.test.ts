import type { Frequency } from '../frequency';
import { currentStreak, globalStreak, recordStreak } from '../streaks';

const daily: Frequency = { type: 'daily' };

describe('currentStreak — daily', () => {
  it('cuenta días consecutivos hasta hoy', () => {
    const keys = ['2024-03-01', '2024-03-02', '2024-03-03'];
    expect(currentStreak(daily, keys, '2024-03-03')).toBe(3);
  });

  it('no rompe la racha si hoy aún no se marca pero ayer sí', () => {
    const keys = ['2024-03-01', '2024-03-02'];
    expect(currentStreak(daily, keys, '2024-03-03')).toBe(2);
  });

  it('se rompe si hay un hueco', () => {
    const keys = ['2024-03-01', '2024-03-03'];
    expect(currentStreak(daily, keys, '2024-03-03')).toBe(1);
  });

  it('es 0 sin check-ins', () => {
    expect(currentStreak(daily, [], '2024-03-03')).toBe(0);
  });

  it('cruza el límite de mes correctamente', () => {
    const keys = ['2024-01-30', '2024-01-31', '2024-02-01'];
    expect(currentStreak(daily, keys, '2024-02-01')).toBe(3);
  });
});

describe('recordStreak — daily', () => {
  it('encuentra la racha más larga del historial, no solo la actual', () => {
    const keys = ['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-10', '2024-01-11'];
    expect(recordStreak(daily, keys)).toBe(3);
  });
});

// 2024-01-01 es lunes: base fija para probar días específicos y semanas.
describe('currentStreak — specificDays (lun, mié, vie)', () => {
  const frequency: Frequency = { type: 'specificDays', days: [0, 2, 4] };

  it('los días no programados no rompen la racha', () => {
    const keys = ['2024-01-01', '2024-01-03', '2024-01-05'];
    expect(currentStreak(frequency, keys, '2024-01-05')).toBe(3);
  });

  it('faltar un día programado sí rompe la racha', () => {
    const keys = ['2024-01-01', '2024-01-05']; // falta el miércoles
    expect(currentStreak(frequency, keys, '2024-01-05')).toBe(1);
  });

  it('evaluar en un día no programado no bloquea el conteo hacia atrás', () => {
    const keys = ['2024-01-01']; // lunes hecho
    expect(currentStreak(frequency, keys, '2024-01-02')).toBe(1); // martes: no programado
  });
});

describe('recordStreak — specificDays', () => {
  it('solo cuenta corridas de días programados', () => {
    const frequency: Frequency = { type: 'specificDays', days: [0, 2, 4] };
    const keys = ['2024-01-01', '2024-01-03', '2024-01-05', '2024-01-15'];
    expect(recordStreak(frequency, keys)).toBe(3);
  });
});

describe('currentStreak — daysPerWeek', () => {
  const frequency: Frequency = { type: 'daysPerWeek', count: 3 };

  it('una semana en curso que ya cumplió la meta cuenta', () => {
    const keys = ['2024-01-01', '2024-01-02', '2024-01-03'];
    expect(currentStreak(frequency, keys, '2024-01-04')).toBe(1);
  });

  it('una semana en curso que no ha cumplido la meta no rompe la racha', () => {
    const keys = ['2024-01-01'];
    expect(currentStreak(frequency, keys, '2024-01-03')).toBe(0);
  });

  it('una semana pasada incompleta sí rompe la racha', () => {
    const keys = ['2023-12-25', '2023-12-26', '2023-12-27', '2024-01-02'];
    expect(currentStreak(frequency, keys, '2024-01-08')).toBe(0);
  });
});

describe('recordStreak — daysPerWeek', () => {
  it('encuentra la corrida de semanas más larga', () => {
    const frequency: Frequency = { type: 'daysPerWeek', count: 2 };
    const keys = [
      '2024-01-01', '2024-01-02', // semana 1: 2 ✓
      '2024-01-08', '2024-01-09', // semana 2: 2 ✓
      '2024-01-22', '2024-01-23', // semana 4 (semana 3 vacía): reinicia
    ];
    expect(recordStreak(frequency, keys)).toBe(2);
  });
});

describe('globalStreak', () => {
  it('exige que TODOS los hábitos activos estén hechos ese día', () => {
    const checkIns = {
      a: ['2024-03-01', '2024-03-02'],
      b: ['2024-03-01', '2024-03-02'],
    };
    expect(globalStreak(['a', 'b'], checkIns, [], '2024-03-02')).toBe(2);
  });

  it('un solo hábito sin marcar rompe la racha global', () => {
    const checkIns = {
      a: ['2024-03-01', '2024-03-02'],
      b: ['2024-03-01'],
    };
    expect(globalStreak(['a', 'b'], checkIns, [], '2024-03-02')).toBe(1);
  });

  it('un protector de racha salva un día fallado', () => {
    const checkIns = {
      a: ['2024-03-01', '2024-03-03'],
      b: ['2024-03-01', '2024-03-03'],
    };
    // 2024-03-02 falló para ambos, pero está protegido
    expect(globalStreak(['a', 'b'], checkIns, ['2024-03-02'], '2024-03-03')).toBe(3);
  });

  it('sin hábitos activos, la racha global es 0', () => {
    expect(globalStreak([], {}, [], '2024-03-03')).toBe(0);
  });
});
