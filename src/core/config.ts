// 数据驱动配置：调参 + 角色定义（来自 data/*.json）。
import tuningJson from '../../data/tuning.json';
import charactersJson from '../../data/characters.json';
import type { CharacterDef, Tuning } from './types';

export const tuning = tuningJson as unknown as Tuning;
export const characters = charactersJson as unknown as CharacterDef[];
