// 整合：把引擎、連線、介面、引導接起來。由整合工作負責。
import '../art/theme.css';
import '../ui/ui.css';
import '../guide/guide.css';
import { createUI } from '../ui/index.js';

const ui = createUI({ root: document.getElementById('ui'), dispatch: () => {} });
ui.render({ room: null, view: null, voice: { mic: false, levels: {} }, net: { status: 'idle' } });
