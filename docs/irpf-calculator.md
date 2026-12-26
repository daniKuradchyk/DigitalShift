# Calculadora de IRPF

Página: `/herramientas/calculadora-irpf`. Estima la cuota de 2024, 2025 y 2026 en el régimen común: País Vasco y Navarra
tienen su propio impuesto.

| Qué | Dónde |
|---|---|
| Cifras de cada año | `tax-rules/<año>.json` |
| Cálculo | `src/lib/tax-engine/index.ts` |
| Módulos: cálculo y datos | `src/lib/tax-engine/modulos.ts` y `data/modulos/irpf/2024-2026.json` |
| Pantalla y textos | `src/app/herramientas/calculadora-irpf/` |
| Lectura de los importes («18.000», «18.000,50») | `src/lib/numbers.ts` |
| Pruebas | `scripts/test-tax-engine.ts` |

Las cifras están leídas en el BOE y en el manual de Renta de la AEAT, el 26 de diciembre de 2026.

## Cómo calcula

Los artículos son de la Ley 35/2006, del IRPF.

1. **Trabajo.** Al bruto se le restan las cotizaciones, el sindicato, el colegio obligatorio y la defensa jurídica. Con ese neto se
   busca la reducción del artículo 20. Los 2.000 € de gastos generales se restan aparte: no cuentan para saber en qué tramo cae.
2. **Actividad en estimación directa simplificada.** Ingresos menos gastos y cuota de autónomo, menos el gasto de difícil
   justificación.
3. **Actividad en módulos.** Unidades por su importe, menos incentivos y amortizaciones, por los índices correctores, menos la
   reducción general del año. Las unidades se cortan a dos decimales, como en los ejemplos de la AEAT.
4. **Rentas de menos de 12.000 € con una actividad**, también en módulos: reducción del artículo 32.2.3.º. Sumada a la del trabajo no
   puede pasar de 3.700 €.
5. **Bases.** Una pérdida de la actividad resta del trabajo, pero no del ahorro (arts. 48 a 50).
6. **Conjunta.** La reducción va primero a la base general y lo que sobra, a la del ahorro. El tope de difícil justificación es uno solo
   para los dos (art. 84.2; manual de Renta 2025, capítulo 7).
7. **Cuota.** A cada base se le aplica su escala y se resta la misma escala aplicada al mínimo personal y familiar. El mínimo va
   primero a la base general y lo que no cabe pasa a la del ahorro (arts. 56 a 66 y 74 a 76).
8. **Deducción por rendimientos del trabajo** (disposición adicional 61.ª). No puede pasar de la parte de la cuota general que toca al
   trabajo.

La reducción del artículo 20 y la deducción del punto 8 se pierden con más de 6.500 € de otras rentas. Ahí cuentan la actividad, el
ahorro y lo que se escribe en «Otras rentas», en neto y sin reducciones.

Si no se escriben los pagos del modelo 131, se estiman: el 2, el 3 o el 4 % por trimestre, menos las retenciones del 1 % y la rebaja de
25 a 100 € para rendimientos de hasta 12.000 € (art. 110.3 del Reglamento). La rebaja depende de lo ganado el año anterior: aquí se
supone el mismo negocio.

## Qué cambia cada año

Lo que no sale en la tabla es igual los tres años.

| Cifra | 2024 | 2025 | 2026 | Norma |
|---|---|---|---|---|
| Ahorro, por encima de 300.000 € | 28 % | 30 % | 30 % | Ley 7/2024 |
| Deducción por trabajo, máximo | no existía | 340 € | 590,89 € | Ley 5/2025 y Real Decreto-ley 5/2026 |
| … entera hasta un bruto de | | 16.576 € | 17.094 € | |
| … y se acaba en | | 18.276 € | 20.048,45 € | |
| Difícil justificación | 5 %, hasta 2.000 € | 5 %, hasta 2.000 € | 10 %, hasta 3.000 € | Reglamento, art. 30, y Real Decreto-ley 43/2026 |
| Reducción general de módulos | 5 % | 5 % | 10 % | Orden de cada año y Real Decreto-ley 43/2026 |

- Órdenes de módulos: HFP/1359/2023, HAC/1347/2024 y HAC/1425/2025. Los importes del quiosco (epígrafe 659.4) son los mismos en las tres.
- En 2026, el modelo 131 de los tres primeros trimestres lleva el 5 % de reducción y solo el cuarto lleva el 10 %. Por eso la pantalla
  pregunta de qué trimestre sale el dato.
- El Congreso convalidó el Real Decreto-ley 43/2026 el 22 de diciembre de 2026 (BOE-A-2026-27040).

## Lo que ninguna fuente oficial aclara

No hay ejemplo de la AEAT que lo resuelva. Se ha elegido la lectura más literal:

- **Tope de 3.700 €.** Cuenta la reducción del trabajo que se aplica de verdad, no la que saldría de la tabla.
- **Deducción por trabajo con sueldo y actividad a la vez.** El sueldo cuenta sin restarle los 2.000 € generales (manual de
  Renta 2025, capítulo 18). Lo que no se aclara es con qué se compara: aquí, con el neto de la actividad antes de reducciones.

## Qué no incluye

- Escalas, mínimos y deducciones propias de cada comunidad (ver más abajo).
- Ceuta, Melilla y La Palma, que tienen deducciones y porcentajes propios, y las reducciones de módulos de 2024 en Lorca y en los
  municipios de la DANA.
- Alquileres cobrados, imputación de otras viviendas, discapacidad, ascendientes a cargo, planes de pensiones, donativos, vivienda y
  pensiones de alimentos a los hijos.
- Las deducciones por maternidad y por familia numerosa o monoparental (arts. 81 y 81 bis).
- La deducción por trabajo de quien cobra un sueldo y, el mismo año, una pensión o el paro. La ley la calcula solo sobre el sueldo y la
  quita si lo demás pasa de 6.500 € (disposición adicional 61.ª); la calculadora suma todos los pagadores sin preguntar qué es cada uno.
- Dos actividades cuando una tiene pérdidas: el gasto de difícil justificación se calcula en cada una por separado.
- La deducción por alquiler de la vivienda habitual, nueva en 2026 (art. 68.6, Real Decreto-ley 29/2026).
- La reducción por inicio de actividad y la de quien trabaja para un solo cliente (art. 32.2 y 32.3).
- En módulos, los índices de temporada y de inicio, y las actividades agrarias. El modo asistido solo trae el epígrafe 659.4. La pantalla
  avisa al pasar los límites de ingresos y de facturación a empresas, pero no mira el de compras (250.000 €).

## Añadir un año

1. Copia el último `tax-rules/<año>.json` y revisa cada cifra en el texto consolidado de la ley, con la redacción vigente el 31 de
   diciembre de ese año. El BOE enseña por defecto la última publicada, aunque todavía no se aplique.
2. Mira la orden de módulos del año. Si cambia los importes, crea otro fichero de datos y enlázalo en `modulos.ts`.
3. Añade el año a `TaxYear`, `RULES` y `TAX_YEARS` en `index.ts`, y a `DATASETS` en `modulos.ts`.
4. Añade a las pruebas los ejemplos resueltos del manual de Renta de ese año.
5. Pon al día los textos y los enlaces de `page.tsx`, la ficha de `src/app/labs/page.tsx`, la del buscador en `src/lib/search.ts` y la
   fecha de la página en `src/app/sitemap.ts`.

Para 2027 ya está publicado que la deducción por trabajo sube a 1.033,58 €, entera hasta 18.004 € y hasta 23.171,89 € (Real Decreto-ley
38/2026). Los porcentajes de 2026 para difícil justificación y módulos son solo de ese año.

## Escalas de las comunidades

La parte autonómica usa para todas la escala del artículo 65, que hasta 300.000 € es igual que la estatal. La de verdad sale distinta:
según la comunidad y la renta, la cuota puede cambiar en cientos de euros, y en más de mil a partir de unos 80.000 € de base. La pantalla
avisa de que esa parte es aproximada.

Para usar las reales haría falta:

1. Una tabla por comunidad y año. Van en `CCAA_SCALES`, en `Calculator.tsx`, y llegan al cálculo como `regionalScale`.
2. Separar el mínimo de cada mitad de la cuota: varias comunidades tienen el suyo (cuadro en el capítulo 14 del manual de Renta).
3. Revisar las quince leyes autonómicas cada diciembre. Algunas cambian a final de año con efecto en ese mismo año.

Las deducciones autonómicas seguirían fuera.

## Pruebas

```bash
npx tsx scripts/test-tax-engine.ts
```

Los casos marcados «manual» son ejemplos resueltos de la AEAT.
