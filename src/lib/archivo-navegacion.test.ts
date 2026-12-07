import { describe, it as test } from "node:test";
import assert from "node:assert/strict";
import { coincideTitulo, mostrarVolverArriba, obtenerIdHash } from "./archivo-navegacion";

describe("navegación del archivo", () => {
  test("retorno por distancia fija, independiente de la longitud del archivo", () => {
    assert.equal(mostrarVolverArriba(319), false);
    assert.equal(mostrarVolverArriba(320), true);
  });
  test("busca títulos sin distinguir tildes y exige todos los términos", () => {
    assert.equal(coincideTitulo("Declaración del Brig. Crespo", "declaracion crespo"), true);
    assert.equal(coincideTitulo("Declaración del Brig. Crespo", "crespo dagger"), false);
    assert.equal(coincideTitulo("Declaración del Brig. Crespo", ""), false);
  });
  test("conserva destinos profundos y tolera hashes malformados", () => {
    assert.equal(obtenerIdHash("#palabras-del-autor"), "palabras-del-autor");
    assert.equal(obtenerIdHash("#Malvinas%20Nacionales"), "Malvinas Nacionales");
    assert.equal(obtenerIdHash("#%ZZ"), "");
  });
});