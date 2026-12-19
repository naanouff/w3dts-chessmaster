/**
 * @file khronosPbrContract.test.ts
 * @project w3dts
 * @description ChessMaster ships Khronos metallic-roughness PBR, not OpenPBR runtime materials.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HOST_DIR = join(ROOT, 'src', 'renderer', 'host');
const GRAPH_DIR = join(ROOT, 'public', 'shader-graphs');

function readHost(name: string): string {
  return readFileSync(join(HOST_DIR, name), 'utf8');
}

describe('Khronos PBR contract', () => {
  it('loads CORE_PBR_KHR_FLAGS on piece and set materials, and PBRGraph at scene entry', () => {
    for (const file of ['ChessDemoProject.ts', 'hdChessPieces.ts', 'spawnChessSet.ts', 'chessLook.ts']) {
      const source = readHost(file);
      expect(source, file).toContain('CORE_PBR_KHR_FLAGS');
      expect(source, file).not.toMatch(/openpbr|OpenPBR|materialx|MaterialX/i);
    }
    const demo = readHost('ChessDemoProject.ts');
    expect(demo).toMatch(/PBRGraph\.json/);
    const runtime = readHost('chessSceneRuntime.ts');
    expect(runtime).toMatch(/PBRGraph\.json/);
    expect(runtime).not.toMatch(/openpbr|OpenPBR|materialx|MaterialX/i);
  });

  it('keeps shipped PBR shader graphs on PBRMasterNode metallic-roughness', () => {
    const graphs = readdirSync(GRAPH_DIR).filter(
      (name) => name.endsWith('.json') && name.includes('PBR')
    );
    expect(graphs.length).toBeGreaterThan(0);
    for (const name of graphs) {
      const raw = readFileSync(join(GRAPH_DIR, name), 'utf8');
      const json = JSON.parse(raw) as {
        nodes?: Array<{ type?: string }>;
      };
      const types = (json.nodes ?? []).map((n) => n.type);
      expect(types, name).toContain('PBRMasterNode');
      expect(raw, name).not.toMatch(/OpenPBR|open_pbr|MaterialX/i);
    }
  });
  it('does not declare an OpenPBR shading model in host materials', () => {
    const hostFiles = readdirSync(HOST_DIR).filter((name) => name.endsWith('.ts'));
    for (const name of hostFiles) {
      const source = readHost(name);
      expect(source, name).not.toMatch(/shadingModel:\s*['"]openpbr['"]/i);
    }
  });
});