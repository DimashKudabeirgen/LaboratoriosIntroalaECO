# 5_Tarea_Sesiones_13_14__El_sector_público.pdf (3 paginas)

<!-- page:1 -->
## Pagina 1

Introducción a la Economía · CIDE · Otoño 2026
Tarea 5 · Bloque D
Tarea 5 · El sector público
Externalidades, bienes públicos y recursos comunes (Sesiones 13 y 14)
Entrega: jueves 29 de octubre de 2026, al inicio de la clase · Valor: 100 puntos
Instrucciones
Muestre todo el procedimiento. Una respuesta numérica sin desarrollo no recibe crédito.
Las cifras de los Problemas 1, 2, 3 y 5 son hipotéticas y están construidas para que la
aritmética salga exacta. Los contextos son mexicanos; los números no describen ningún caso
real.
El Problema 4 requiere R y parte del script BloqueD_sesion13_impuesto_pigouviano.R.
Entregue el código modificado junto con sus respuestas.
El Problema 6 es un texto de máximo una cuartilla. Se califica la calidad del argumento,
no la posición que usted defienda.
Puede discutir la tarea con sus compañeros; cada quien redacta y entrega la suya.
Problema 1 · Una externalidad negativa, de principio a fin (20 puntos)
En un municipio del Bajío, las ladrilleras artesanales venden ladrillo en un mercado competitivo
(cifras hipotéticas). La demanda es Qd = 200 −2P y la oferta es Qs = 2P −40, con Q en miles de
ladrillos y P en pesos por millar. Al cocer el ladrillo, cada millar produce humo que causa a los vecinos
un daño de $10.
(a) Encuentre el precio y la cantidad del equilibrio de mercado. ¿Cuánto vale el daño total a los
vecinos en ese equilibrio?
(b) Escriba la demanda inversa, el costo privado marginal y el costo social marginal. Encuentre la
cantidad socialmente óptima. Grafique las tres curvas, marque Qm y Q∗y sombree la pérdida de
eficiencia de la externalidad.
(c) El municipio impone un impuesto de $10 por millar. Calcule el precio que paga el comprador,
el que recibe el vendedor y la nueva cantidad. ¿Qué fracción del impuesto absorbe cada lado?
Relacione su respuesta con las pendientes de las curvas.
(d) Complete la tabla y explique en dos líneas por qué el bienestar social sube aunque los excedentes
del consumidor y del productor bajen.
Sin impuesto
Con t = 10
Excedente del consumidor
Excedente del productor
Recaudación
Daño a los vecinos
Bienestar social
(e) Suponga que el municipio, para “ir a la segura”, fija el impuesto en $20. Calcule el bienestar
social y compárelo con el de los incisos anteriores. ¿Qué lección le deja el resultado a un regulador
que no sabe cuánto vale el daño?
1

---

<!-- page:2 -->
## Pagina 2

Introducción a la Economía · CIDE · Otoño 2026
Tarea 5 · Bloque D
(f) Externalidad positiva. Un centro de salud aplica vacunas contra la influenza. El beneficio privado
marginal de los vacunados es P = 50 −Q/2 y el costo marginal de aplicar dosis es P = 10 + Q/2
(Q en cientos de dosis). Cada dosis protege además a terceros, con un beneficio externo de $10.
Encuentre la cantidad de mercado, la óptima, el subsidio correctivo, su costo para el erario y la
ganancia de bienestar que produce.
Problema 2 · Regular, gravar o crear un mercado (15 puntos)
Dos cementeras de un mismo corredor industrial emiten cada una 500 toneladas al año de un
contaminante (cifras hipotéticas, miles de pesos). La autoridad quiere reducir las emisiones totales en
300 toneladas. El costo marginal de abatir la tonelada número q es 2q para la planta A y 4q para la
planta B.
(a) Con una regulación que obliga a cada planta a reducir 150 toneladas, calcule el costo total de
abatimiento.
(b) Encuentre el impuesto por tonelada emitida que logra la meta. ¿Cuánto abate cada planta? ¿Cuál
es el costo total de abatimiento? ¿Cuánto se ahorra respecto de (a)?
(c) En lugar del impuesto, la autoridad emite 700 permisos negociables y reparte 350 a cada planta.
¿Qué planta vende permisos, cuántos, y a qué precio? Compare con (b).
(d) Explique en qué situación preferiría la autoridad fijar el precio (impuesto) y en cuál fijar la
cantidad (permisos).
(e) Verdadero o falso, con justificación (CORE Micro §10.4): “Como el impuesto pigouviano lleva al
mercado a la cantidad eficiente, es una mejora de Pareto respecto del equilibrio de mercado.”
Problema 3 · Coase en una colonia (15 puntos)
Un taller de hojalatería trabaja de noche en una colonia de Iztapalapa (cifras hipotéticas, miles de
pesos al año). El ruido causa a cada una de las 40 familias vecinas un daño de 3. Aislar acústicamente
el taller cuesta 80.
(a) ¿Cuál es el resultado eficiente? Justifique.
(b) Si la ley le da al taller el derecho a hacer ruido y negociar no cuesta nada, ¿qué ocurre? ¿Entre
qué montos por familia estaría el pago?
(c) Si la ley les da a las familias el derecho al silencio, ¿qué ocurre? ¿Quién paga?
(d) Ahora suponga que organizar a las 40 familias para negociar cuesta 50. Repita (b) y (c). ¿Sigue
siendo irrelevante para la eficiencia a quién se asigna el derecho?
(e) Con base en (d), ¿qué le recomendaría a un legislador que tiene que decidir a quién asignar el
derecho en situaciones con muchos afectados? Una respuesta breve y argumentada.
Problema 4 · Taller de R: el impuesto pigouviano (15 puntos)
Use el script BloqueD_sesion13_impuesto_pigouviano.R.
(a) Córralo tal cual y reporte el bienestar social sin impuesto y con t = 5. Verifique que la ganancia
coincide con el triángulo 1
2 × 5 × (60 −54).
(b) Cambie el costo externo marginal a CEM <- 8. Reporte la cantidad óptima que obtiene el script
por los dos caminos, los precios del comprador y del vendedor con t = 8, el bienestar social sin
impuesto y con impuesto, y la ganancia.
2

---

<!-- page:3 -->
## Pagina 3

Introducción a la Economía · CIDE · Otoño 2026
Tarea 5 · Bloque D
(c) Con CEM <- 8, ¿con qué impuesto distinto de cero el bienestar social es igual al que hay sin
impuesto? Encuéntrelo con el script y explique con la geometría por qué es exactamente ese
número.
(d) Con el script BloqueD_sesion13_contingencias.R, cuente por año sólo las activaciones cuyo
contaminante es exclusivamente ozono (contaminante == .O3"). Escriba la línea de código que
usó y reporte el conteo de 2016 a 2026.
Problema 5 · Bienes públicos y recursos comunes (15 puntos)
(a) Clasifique cada bien según la tabla de rivalidad y exclusión de CORE (Micro §10.7) y justifique
en una línea: (i) el Metrobús en hora pico; (ii) una transmisión del Mundial 2026 por televisión
abierta; (iii) el acuífero de la Ciudad de México; (iv) una patente sobre un medicamento; (v) la
señal del sistema de alerta sísmica; (vi) los peces de una laguna costera cuyo acceso controla una
cooperativa.
(b) Tres vecinos deciden cuántas cámaras de vigilancia comunitaria instalar en su calle. Cada cámara
cuesta $35. El beneficio marginal de la cámara número n es 30 −5n, 25 −5n y 20 −5n para cada
vecino (nunca menor que cero). ¿Cuántas cámaras es eficiente instalar? ¿Cuántas se instalarían si
cada quien decide por su cuenta? ¿Cuánto beneficio neto se pierde?
(c) Un lago de acceso libre tiene una captura total de F(n) = 24n −n2 (en miles de pesos) con
n lanchas, y operar cada lancha cuesta 4. Encuentre el número de lanchas con acceso libre, el
óptimo y la ganancia total en cada caso.
(d) La autoridad decide cobrar una licencia anual por lancha. ¿De qué monto debe ser para que, con
acceso libre, entre exactamente el número óptimo de lanchas? ¿Cuánto recauda? Compare la
recaudación con la ganancia del inciso (c).
(e) En lugar de la licencia, los pescadores de la orilla proponen formar una cooperativa. Con base en
los principios de diseño de Ostrom, proponga tres reglas concretas para la cooperativa y diga qué
principio aplica cada una.
Problema 6 · Juicio, evidencia y argumentación (20 puntos)
Desde el 1 de enero de 2026, el IEPS grava con $1.50 por litro las bebidas saborizadas con
edulcorantes añadidos, que antes no pagaban el impuesto. Escriba un texto de máximo una cuartilla
que evalúe la siguiente afirmación:
“El IEPS de $1.50 por litro a las bebidas con edulcorantes es un impuesto pigouviano justificado.”
Su texto debe:
(i) identificar quiénes ganan y quiénes pierden con el impuesto;
(ii) presentar el mejor argumento a favor y el mejor argumento en contra, no el más fácil de refutar;
(iii) distinguir con precisión entre externalidad, externalidad fiscal e internalidad, y decir cuál de ellas
podría justificar el impuesto;
(iv) decir qué evidencia concreta —qué dato, medido cómo— permitiría decidir entre los dos argu-
mentos.
Fuentes sugeridas: las notas y la presentación del Bloque D; la iniciativa del Ejecutivo publicada en
la Gaceta Parlamentaria del 8 de septiembre de 2025 (https://gaceta.diputados.gob.mx/PDF/66/2
025/sep/20250908-E.pdf); y Colchero et al. (2017), Salud Pública de México 59(2): 137–146 (https:
//www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S0036-36342017000200137).
3

---
