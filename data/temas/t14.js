// Tema 14. Derechos y deberes de los funcionarios. Carrera administrativa. Promoción interna. Retribuciones.
// Régimen disciplinario. Seguridad Social de los funcionarios.
// Fuentes: TREBEP (RDLeg 5/2015), texto consolidado del BOE a 9/12/2026, y LGSS (RDLeg 8/2015), DA 3ª.
// Permisos de nacimiento y fallecimiento según el Real Decreto-ley 42/2026 (en vigor desde el 26/11/2026,
// pendiente de convalidación por el Congreso): si no se convalida, volver a las cifras anteriores (19 semanas; 3/5 días).

export default {
  esquema: `
<h3>Derechos (arts. 14 y 15 TREBEP)</h3>
<ul>
  <li><b>Individuales (art. 14)</b>: inamovilidad en la condición de funcionario de carrera, desempeño efectivo de las funciones, progresión en la carrera, percibir retribuciones e indemnizaciones, formación continua, conciliación, libertad de expresión, jornada y vacaciones…</li>
  <li><b>Ejercidos colectivamente (art. 15)</b>: libertad sindical, negociación colectiva, <b>huelga</b> (garantizando los servicios esenciales), planteamiento de conflictos colectivos y reunión.</li>
  <li><b>Vacaciones (art. 50)</b>: al menos <b>22 días hábiles</b> por año completo de servicio.</li>
  <li><b>Permisos (art. 48)</b>: por <b>matrimonio</b>, <b>15 días</b>; por <b>asuntos particulares</b>, <b>6 días</b> al año; por traslado de domicilio sin cambio de residencia, 1 día; para exámenes finales, los días de su celebración…</li>
  <li><b>Fallecimiento</b> (art. 48.a bis): del cónyuge, pareja de hecho o familiar de <b>1.er grado de consanguinidad</b>, <b>10 días hábiles</b>; de familiar de 1.er grado de afinidad o 2.º grado, <b>3 días hábiles</b> (misma localidad) o <b>5</b> (distinta localidad). Puede empezar a disfrutarse en cualquier momento de las <b>4 semanas</b> siguientes al fallecimiento.</li>
  <li><b>Accidente o enfermedad grave, hospitalización</b> (art. 48.a): familiar de 1.er grado, <b>5 días hábiles</b>; de 2.º grado, <b>4 días hábiles</b>.</li>
  <li><b>Nacimiento</b> (art. 49.a): <b>20 semanas</b> para cada progenitor (<b>34</b> en familias monoparentales): <b>6</b> obligatorias tras el parto, a jornada completa; <b>11</b> a repartir hasta que el bebé cumpla 12 meses; y <b>3</b> para su cuidado hasta que cumpla 8 años. Es un derecho individual e intransferible. Adopción, guarda y acogimiento (art. 49.b): mismas 20 semanas.</li>
  <li class="muted">Aviso: estas cifras de nacimiento y fallecimiento vienen del <b>Real Decreto-ley 42/2026</b> (en vigor el 26/11/2026). Antes eran 19 semanas y 3 o 5 días. Las bases dicen que entra la ley vigente el día del examen.</li>
</ul>

<h3>Deberes: código de conducta (arts. 52 a 54)</h3>
<ul>
  <li>Desempeñar las tareas con diligencia y velar por los intereses generales, con sujeción a la Constitución y al ordenamiento jurídico.</li>
  <li><b>Principios éticos (art. 53)</b> y <b>de conducta (art. 54)</b>: objetividad, integridad, neutralidad, responsabilidad, imparcialidad, confidencialidad, dedicación al servicio público, transparencia, ejemplaridad, austeridad, accesibilidad, eficacia, honradez, igualdad entre mujeres y hombres…</li>
</ul>

<h3>Carrera profesional (arts. 16 a 18)</h3>
<ul>
  <li><b>Carrera horizontal</b>: progresar de grado, categoría o escalón <b>sin cambiar de puesto</b>.</li>
  <li><b>Carrera vertical</b>: ascenso en la estructura de puestos por concurso o libre designación.</li>
  <li><b>Promoción interna vertical</b>: ascenso de un cuerpo o escala de un subgrupo a otro superior. <b>Promoción interna horizontal</b>: acceso a cuerpos o escalas del mismo subgrupo.</li>
  <li>Para la promoción interna se exigen al menos <b>2 años de servicio activo</b> en el subgrupo inferior (art. 18.2).</li>
</ul>

<h3>Retribuciones (arts. 21 a 30)</h3>
<ul>
  <li><b>Básicas (art. 23)</b>: <b>sueldo</b> (según el subgrupo) y <b>trienios</b> (por cada <b>3 años</b> de servicio). Se fijan en la Ley de Presupuestos Generales del Estado.</li>
  <li><b>Pagas extraordinarias</b>: <b>dos al año</b>, cada una por el importe de una mensualidad de retribuciones básicas y de la totalidad de las complementarias, salvo las de carácter variable (art. 22.4).</li>
  <li><b>Complementarias (art. 24)</b>: según la progresión en la carrera, la especial dificultad técnica o responsabilidad del puesto, el grado de interés e iniciativa o desempeño, y los servicios extraordinarios fuera de la jornada. En la AGE: complemento de <b>destino</b>, <b>específico</b>, de <b>productividad</b> y <b>gratificaciones</b>.</li>
  <li><b>Indemnizaciones por razón del servicio</b> (art. 28): dietas, gastos de viaje y de traslado.</li>
</ul>

<h3>Régimen disciplinario (arts. 93 a 98)</h3>
<ul>
  <li><b>Faltas</b>: <b>muy graves</b> (art. 95.2, lista cerrada), <b>graves</b> y <b>leves</b>.</li>
  <li><b>Sanciones (art. 96)</b>: <b>separación del servicio</b> (solo por faltas muy graves), despido disciplinario del personal laboral, <b>suspensión firme</b> de funciones (máximo <b>6 años</b>), traslado forzoso, demérito, <b>apercibimiento</b>…</li>
  <li><b>Prescripción (art. 97)</b>: faltas muy graves, <b>3 años</b>; graves, <b>2 años</b>; leves, <b>6 meses</b>. Sanciones muy graves, <b>3 años</b>; graves, <b>2 años</b>; leves, <b>1 año</b>.</li>
  <li><b>Procedimiento (art. 98)</b>: no se pueden imponer sanciones por faltas graves o muy graves sin procedimiento previo. Separación entre fase <b>instructora</b> y <b>sancionadora</b>. <b>Suspensión provisional</b> como medida cautelar: máximo <b>6 meses</b>, salvo paralización imputable al interesado.</li>
</ul>

<h3>Seguridad Social de los funcionarios</h3>
<ul>
  <li><b>Mutualismo administrativo</b>: los funcionarios civiles del Estado están protegidos por <b>MUFACE</b> (asistencia sanitaria, incapacidad temporal, prestaciones sociales…).</li>
  <li><b>Pensiones</b>: los que ingresaron <b>antes del 1 de enero de 2011</b> están en el <b>Régimen de Clases Pasivas</b>; los que ingresan <b>desde esa fecha</b>, en el <b>Régimen General de la Seguridad Social</b> (hoy, disposición adicional 3ª de la LGSS; antes, RDL 13/2010), manteniendo el mutualismo administrativo.</li>
</ul>
<p class="nota">Prescripción de faltas: <b>3 años - 2 años - 6 meses</b>. Prescripción de sanciones: <b>3 años - 2 años - 1 año</b>.</p>
`,

  claves: [
    { f: 'Derechos de los funcionarios ejercidos colectivamente', b: 'Libertad sindical, negociación colectiva, huelga, conflictos colectivos y reunión', r: 'Art. 15 TREBEP' },
    { f: 'Días de vacaciones anuales', b: 'Al menos 22 días hábiles por año completo de servicio', r: 'Art. 50 TREBEP' },
    { f: 'Permiso por matrimonio', b: '15 días', r: 'Art. 48.l TREBEP' },
    { f: 'Días de asuntos particulares', b: '6 días al año', r: 'Art. 48.k TREBEP' },
    { f: 'Carrera horizontal', b: 'Progresión de grado, categoría o escalón sin cambiar de puesto', r: 'Art. 16.3.a TREBEP' },
    { f: 'Antigüedad exigida para la promoción interna', b: '2 años de servicio activo en el subgrupo inferior', r: 'Art. 18.2 TREBEP' },
    { f: 'Retribuciones básicas', b: 'Sueldo y trienios', r: 'Art. 23 TREBEP' },
    { f: 'Pagas extraordinarias', b: 'Dos al año', r: 'Art. 22.4 TREBEP' },
    { f: 'Sanción reservada a las faltas muy graves', b: 'La separación del servicio', r: 'Art. 96.1.a TREBEP' },
    { f: 'Prescripción de las faltas', b: 'Muy graves 3 años, graves 2 años, leves 6 meses', r: 'Art. 97 TREBEP' },
    { f: 'Prescripción de las sanciones', b: 'Muy graves 3 años, graves 2 años, leves 1 año', r: 'Art. 97 TREBEP' },
    { f: 'Duración máxima de la suspensión provisional', b: '6 meses, salvo paralización imputable al interesado', r: 'Art. 98.3 TREBEP' },
    { f: 'Régimen de pensiones de los funcionarios que ingresan desde 2011', b: 'Régimen General de la Seguridad Social (manteniendo MUFACE)', r: 'DA 3ª LGSS (RDLeg 8/2015)' },
    { f: 'Permiso por fallecimiento de cónyuge, pareja o familiar de 1.er grado de consanguinidad', b: '10 días hábiles, a iniciar dentro de las 4 semanas siguientes', r: 'Art. 48.a bis TREBEP' },
    { f: 'Permiso por fallecimiento de familiar de 2.º grado (o 1.er grado de afinidad)', b: '3 días hábiles en la misma localidad; 5 en distinta', r: 'Art. 48.a bis TREBEP' },
    { f: 'Permiso por nacimiento', b: '20 semanas por progenitor (34 si monoparental): 6 obligatorias + 11 hasta los 12 meses + 3 hasta los 8 años', r: 'Art. 49.a TREBEP' },
    { f: 'Permiso por enfermedad grave u hospitalización de familiar', b: '1.er grado: 5 días hábiles; 2.º grado: 4 días hábiles', r: 'Art. 48.a TREBEP' },
  ],

  preguntas: [
    { q: '¿Cuál de los siguientes es un derecho de los funcionarios ejercido colectivamente?', o: ['La inamovilidad', 'La huelga', 'La formación continua', 'La progresión en la carrera'], c: 1, e: 'Art. 15: son derechos individuales ejercidos colectivamente la libertad sindical, la negociación colectiva, la huelga, el planteamiento de conflictos colectivos y la reunión.', r: 'Art. 15 TREBEP' },
    { q: 'Los funcionarios tienen derecho a disfrutar como mínimo, durante cada año natural, de unas vacaciones retribuidas de:', o: ['22 días hábiles', '30 días naturales', '25 días hábiles', '1 mes'], c: 0, e: 'Art. 50.1: los funcionarios tendrán derecho a disfrutar, durante cada año natural, de unas vacaciones retribuidas de veintidós días hábiles, o de los días que correspondan proporcionalmente si el tiempo de servicio es menor.', r: 'Art. 50.1 TREBEP' },
    { q: 'El permiso por matrimonio o registro de pareja de hecho es de:', o: ['10 días', '15 días', '20 días', '1 mes'], c: 1, e: 'Art. 48.l: por razón de matrimonio, quince días.', r: 'Art. 48.l TREBEP' },
    { q: 'Los días de permiso por asuntos particulares son:', o: ['3 días', '5 días', '6 días', '10 días'], c: 2, e: 'Art. 48.k: por asuntos particulares, seis días al año.', r: 'Art. 48.k TREBEP' },
    { q: 'La carrera horizontal consiste en:', o: ['El ascenso a un cuerpo de un subgrupo superior', 'La progresión de grado, categoría, escalón u otros conceptos análogos, sin necesidad de cambiar de puesto de trabajo', 'El cambio de puesto por concurso', 'El acceso a cuerpos del mismo subgrupo'], c: 1, e: 'Art. 16.3.a: la carrera horizontal consiste en la progresión de grado, categoría, escalón u otros conceptos análogos, sin necesidad de cambiar de puesto de trabajo.', r: 'Art. 16.3.a TREBEP' },
    { q: 'El ascenso desde cuerpos o escalas de un subgrupo a otro superior se denomina:', o: ['Carrera horizontal', 'Carrera vertical', 'Promoción interna vertical', 'Promoción interna horizontal'], c: 2, e: 'Art. 16.3.c: promoción interna vertical, que consiste en el ascenso desde cuerpos o escalas de un subgrupo, o grupo si no tiene subgrupo, a otro superior.', r: 'Art. 16.3.c TREBEP' },
    { q: 'Para participar en la promoción interna, los funcionarios deben poseer una antigüedad de servicio activo en el subgrupo inferior de al menos:', o: ['1 año', '2 años', '3 años', '5 años'], c: 1, e: 'Art. 18.2: los funcionarios deberán poseer los requisitos exigidos para el ingreso, tener una antigüedad de, al menos, dos años de servicio activo en el inferior subgrupo, o grupo si no tiene subgrupo, y superar las pruebas.', r: 'Art. 18.2 TREBEP' },
    { q: 'Son retribuciones básicas de los funcionarios:', o: ['El complemento de destino y el específico', 'El sueldo y los trienios', 'El sueldo y el complemento de productividad', 'Los trienios y las gratificaciones'], c: 1, e: 'Art. 23: las retribuciones básicas, que se fijan en la Ley de Presupuestos Generales del Estado, estarán integradas única y exclusivamente por el sueldo y los trienios.', r: 'Art. 23 TREBEP' },
    { q: 'Los trienios consisten en una cantidad igual para cada subgrupo por cada:', o: ['Año de servicio', 'Dos años de servicio', 'Tres años de servicio', 'Cinco años de servicio'], c: 2, e: 'Art. 23.b: los trienios consisten en una cantidad, que será igual para cada subgrupo o grupo de clasificación profesional, por cada tres años de servicio.', r: 'Art. 23.b TREBEP' },
    { q: '¿Cuántas pagas extraordinarias perciben al año los funcionarios?', o: ['Una', 'Dos', 'Tres', 'Cuatro'], c: 1, e: 'Art. 22.4: las pagas extraordinarias serán dos al año.', r: 'Art. 22.4 TREBEP' },
    { q: '¿Cuál de las siguientes es una retribución complementaria?', o: ['El sueldo', 'Los trienios', 'El complemento específico', 'La paga extraordinaria'], c: 2, e: 'En la AGE las retribuciones complementarias son el complemento de destino, el específico, el de productividad y las gratificaciones por servicios extraordinarios.', r: 'Art. 24 TREBEP' },
    { q: 'La sanción de separación del servicio de los funcionarios solo puede imponerse por:', o: ['Faltas leves reiteradas', 'Faltas graves', 'Faltas muy graves', 'Cualquier falta, si hay reincidencia'], c: 2, e: 'Art. 96.1.a: separación del servicio de los funcionarios, que en el caso de los interinos comportará la revocación de su nombramiento, y que solo podrá sancionar la comisión de faltas muy graves.', r: 'Art. 96.1.a TREBEP' },
    { q: 'Las faltas muy graves prescriben a los:', o: ['6 meses', '1 año', '2 años', '3 años'], c: 3, e: 'Art. 97: las infracciones muy graves prescribirán a los 3 años, las graves a los 2 años y las leves a los 6 meses.', r: 'Art. 97 TREBEP' },
    { q: 'Las faltas leves prescriben a los:', o: ['1 mes', '6 meses', '1 año', '2 años'], c: 1, e: 'Art. 97: las faltas leves prescriben a los 6 meses. Las sanciones por faltas leves, en cambio, prescriben al año.', r: 'Art. 97 TREBEP' },
    { q: 'Las sanciones impuestas por faltas leves prescriben:', o: ['A los 6 meses', 'Al año', 'A los 2 años', 'A los 3 años'], c: 1, e: 'Art. 97: las sanciones impuestas por faltas muy graves prescriben a los 3 años, las impuestas por faltas graves a los 2 años y las impuestas por faltas leves al año.', r: 'Art. 97 TREBEP' },
    { q: 'La suspensión provisional como medida cautelar en un procedimiento disciplinario no podrá exceder de:', o: ['3 meses', '6 meses', '1 año', '2 años'], c: 1, e: 'Art. 98.3: la suspensión provisional como medida cautelar no podrá exceder de 6 meses, salvo en caso de paralización del procedimiento imputable al interesado.', r: 'Art. 98.3 TREBEP' },
    { q: 'En el procedimiento disciplinario, el TREBEP exige:', o: ['Que el mismo órgano instruya y resuelva', 'La debida separación entre la fase instructora y la sancionadora, encomendándose a órganos distintos', 'Que resuelva siempre un juez', 'Que el expedientado elija al instructor'], c: 1, e: 'Art. 98.2: en los procedimientos se establecerá la debida separación entre la fase instructora y la sancionadora, encomendándose a órganos distintos.', r: 'Art. 98.2 TREBEP' },
    { q: 'Los funcionarios civiles de la AGE que ingresan a partir del 1 de enero de 2011 quedan incluidos, a efectos de pensiones, en:', o: ['El Régimen de Clases Pasivas', 'El Régimen General de la Seguridad Social', 'Un régimen especial de MUFACE', 'El Régimen Especial de Trabajadores Autónomos'], c: 1, e: 'Desde el 1 de enero de 2011, los funcionarios de nuevo ingreso están en el Régimen General de la Seguridad Social a efectos de pensiones, y mantienen el mutualismo administrativo (MUFACE). Lo introdujo el RDL 13/2010; hoy lo recoge la disposición adicional 3ª de la LGSS.', r: 'DA 3ª LGSS (RDLeg 8/2015)' },
    { q: 'La mutualidad de los funcionarios civiles del Estado es:', o: ['ISFAS', 'MUGEJU', 'MUFACE', 'INSS'], c: 2, e: 'MUFACE (Mutualidad General de Funcionarios Civiles del Estado). ISFAS es la de las Fuerzas Armadas y MUGEJU la de la Administración de Justicia.', r: 'Mutualismo administrativo' },
    { q: 'Según el artículo 49.a del TREBEP, el permiso por nacimiento de cada progenitor tiene una duración de:', o: ['16 semanas', '19 semanas', '20 semanas', '26 semanas'], c: 2, e: 'Art. 49.a (redacción del RDL 42/2026): la madre biológica y el progenitor diferente tienen derecho cada uno a 20 semanas. Antes eran 19.', r: 'Art. 49.a TREBEP' },
    { q: 'En caso de monoparentalidad, el permiso por nacimiento es de:', o: ['20 semanas', '26 semanas', '32 semanas', '34 semanas'], c: 3, e: 'Art. 49.a: en el supuesto de monoparentalidad, por existir una única persona progenitora, el permiso será de 34 semanas (antes, 32).', r: 'Art. 49.a TREBEP' },
    { q: 'Del permiso por nacimiento, ¿cuántas semanas son de descanso obligatorio inmediatamente posteriores al parto?', o: ['2', '4', '6', '11'], c: 2, e: 'Art. 49.a.1.º: seis semanas ininterrumpidas inmediatamente posteriores al parto, obligatorias y a jornada completa.', r: 'Art. 49.a TREBEP' },
    { q: 'Las semanas del permiso por nacimiento destinadas al cuidado del menor pueden disfrutarse hasta que el hijo o hija cumpla:', o: ['12 meses', '3 años', '6 años', '8 años'], c: 3, e: 'Art. 49.a.3.º: tres semanas (seis si es monoparental) para el cuidado del menor, hasta que cumpla los ocho años. Las once semanas del 2.º tramo, en cambio, hasta los doce meses.', r: 'Art. 49.a TREBEP' },
    { q: 'El permiso por fallecimiento del cónyuge, pareja de hecho o familiar de primer grado de consanguinidad es de:', o: ['3 días hábiles', '5 días hábiles', '10 días hábiles', '15 días naturales'], c: 2, e: 'Art. 48.a bis (redacción del RDL 42/2026): diez días hábiles, que pueden empezar a disfrutarse en cualquier momento de las cuatro semanas siguientes al fallecimiento.', r: 'Art. 48.a bis TREBEP' },
    { q: 'Por fallecimiento de un familiar de segundo grado de consanguinidad en distinta localidad, el permiso es de:', o: ['2 días hábiles', '3 días hábiles', '4 días hábiles', '5 días hábiles'], c: 3, e: 'Art. 48.a bis: para familiares de primer grado de afinidad o de segundo grado, tres días hábiles en la misma localidad y cinco en distinta localidad.', r: 'Art. 48.a bis TREBEP' },
    { q: 'Por hospitalización de un familiar de primer grado, el funcionario tiene un permiso de:', o: ['2 días hábiles', '3 días hábiles', '4 días hábiles', '5 días hábiles'], c: 3, e: 'Art. 48.a: cinco días hábiles para cónyuge, pareja de hecho o parientes de primer grado (o conviviente que requiera cuidado); cuatro si es familiar de segundo grado.', r: 'Art. 48.a TREBEP' },
  ],
};
