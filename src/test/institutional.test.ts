import { describe, expect, it } from 'vitest';
import { filterPhotographs } from '@/lib/content';
describe('Galería documental',()=>{
 it('filtra las fotografías por categoría',()=>{const result=filterPhotographs('Amarres');expect(result).toHaveLength(1);expect(result[0]?.category).toBe('Amarres')});
 it('no inventa fotografías del archivo histórico',()=>{expect(filterPhotographs('Archivo histórico')).toHaveLength(0)});
 it('Todas muestra la selección completa',()=>{expect(filterPhotographs('Todas')).toHaveLength(5)});
});
