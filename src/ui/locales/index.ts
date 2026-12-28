import enBase from './en';
import frBase from './fr';
import esBase from './es';
import en2 from './v2/en';
import fr2 from './v2/fr';
import es2 from './v2/es';
import en3 from './v3/en';
import fr3 from './v3/fr';
import es3 from './v3/es';
import en4 from './v4/en';
import fr4 from './v4/fr';
import es4 from './v4/es';

/** Base dictionaries with the 2.0, 2.1 then 3.0 strings merged over them (the later layer wins on shared keys). */
export const en: Record<string, string> = { ...enBase, ...en2, ...en3, ...en4 };
export const fr: Record<string, string> = { ...frBase, ...fr2, ...fr3, ...fr4 };
export const es: Record<string, string> = { ...esBase, ...es2, ...es3, ...es4 };
