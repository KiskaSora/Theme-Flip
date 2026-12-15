/*
 * Theme Flip v1.2.1
 * Кнопка в меню волшебной палочки + панель в настройках расширений.
 *
 *  • тёмная ⇄ светлая с сохранением оттенка (в обе стороны)
 *  • плавный переход
 *  • ползунки: оттенок, насыщенность, яркость фона
 *  • свой цвет акцента
 *  • тинт: окрасить всю тему в выбранный цвет
 *  • панель с превью «до / после» в цветах твоей темы
 *  • пресеты: сохранить рецепт перекраски, экспорт / импорт файлом
 *  • авто-режим: по системной теме или по времени суток
 *
 * Работает через CSS-переменные --SmartTheme*, цвета из Custom CSS темы
 * (элемент <style id="custom-style">) и <style>/inline-цвета в сообщениях.
 * Файл темы не меняется. Выключение = всё как было.
 */
(() => {
    if(window.themeFlip?.__atelier)return;
    const LS_ENABLED = 'themeFlip_light';
    const LS_SETTINGS = 'themeFlip_settings';
    const LS_PRESETS = 'themeFlip_presets';
    const MAX_PRESETS = 100;

    // ====== тексты интерфейса: русский / English (язык берётся из настроек Таверны) ======
    const I18N = {
        ru: {
            menuBtn: 'Светлая / тёмная тема', off: 'выкл', before: 'ДО', after: 'ПОСЛЕ',
            sQuote: '«текст в кавычках»', sItalic: 'курсив', sRest: ' и обычный текст',
            light: 'Светлая', dark: 'Тёмная', tint: 'Тинт', noTint: 'Без тинта', customColor: 'Свой цвет',
            sat: 'Насыщенность', bg: 'Яркость фона', auto: 'Авто-режим', manual: 'Вручную',
            system: 'Система', time: 'По времени', lightFromTo: 'Светлая с / до',
            chat: 'Перекрашивать содержимое чата', chatHint: 'Отключи, если в очень длинных чатах заметны лаги',
            presets: 'Пресеты', name: 'Название', save: 'Сохранить', export: 'Экспорт', import: 'Импорт',
            invert: 'Менять тёмная ⇄ светлая', reset: 'Сбросить', presetN: 'Пресет ',
            maxPresets: n => `Максимум ${n} пресетов — удали лишние`,
            chipLight: 'светлая', chipDark: 'тёмная', chipTint: 'тинт', chipNone: 'нет',
            myTheme: 'Моя тема', badFile: 'Не получилось прочитать файл',
            noPresets: 'В файле нет подходящих пресетов',
            imported: n => `Импортировано пресетов: ${n}`,
            prSearch:'Поиск образов',prAll:'Все',prFav:'Избранное',prNoMatch:'Ничего не найдено',prRename:'Переименовать',prCopy:'Дублировать',prCopySuffix:'копия',prUpdate:'Обновить текущим видом',prFavorite:'В избранное / из избранного',prBind:'Привязать к текущей теме',prUnbind:'Отвязать от темы',prThemeMissing:'Не удалось определить название темы',prThemeMismatch:n=>`Этот образ привязан к теме «${n}». Применить к текущей теме?`,prDelete:n=>`Удалить образ «${n}»?`,prReplace:n=>`Заменить образ «${n}» текущими настройками?`,prExists:'Образ с таким названием уже есть',prStorageError:'Не удалось сохранить данные в браузере',prExportOne:'Экспорт образа',prExportAll:'Вся коллекция',prExportCurrent:'Текущий образ',prBackup:'Резервная копия',prRestoreConfirm:'Восстановить настройки и добавить образы из резервной копии? Текущие образы не будут заменены.',prImportReport:(a,d,k)=>`Добавлено: ${a} · Дубликаты: ${d} · Пропущено: ${k}`,prExportTitle:'Экспорт и резервное копирование',prCss:'CSS-слой',prFullCss:'CSS с исходной темой',prCssHint:'CSS-слой применяй после исходной темы. Полный CSS включает её Custom CSS и известные цветовые переменные. Содержимое чата не экспортируется.',prCssConfirm:'Полный CSS включает исходный Custom CSS, в том числе ссылки на ресурсы. Проверь файл перед публикацией.',prCssEmpty:'Нет активного преобразования для экспорта',prImportBackup:'Настройки восстановлены',prMore:'Действия',prBindLabel:'Привязать при сохранении',
            tabStudio:'Студия',tabPalettes:'Палитры',tabSettings:'Настройки',atelierStatus:'Исходная тема',atelierActive:'Обработка включена',
            atelierAuto:'Авто',atelierPreview:'Сравнение',atelierTune:'Тонкая настройка',atelierSave:'Сохранить текущий образ',
            atelierSaved:'Пресет сохранён',atelierEmpty:'Здесь появятся твои сохранённые образы',atelierReset:'Сбросить оформление',
            atelierResetHint:'Вернуть оригинальные цвета. Пресеты сохранятся.',atelierResetConfirm:'Сбросить текущие настройки Theme Flip? Пресеты останутся.',
            atelierRoles:'Редактор элементов',atelierRoleHint:'Включи свой оттенок или зафиксируй исходный цвет.',atelierManage:'Сохранённые образы',
            atelierCurrent:'Текущий образ',atelierCustom:'Своя палитра',atelierNative:'Без палитры',atelierMore:'Дополнительные параметры',
            atelierScope:'Область обработки',atelierTiming:'Автопереключение',atelierDelete:'Удалить',atelierApply:'Применить',atelierVersion:'Цветовой движок OKLCH',
            advanced:'Студия цвета', palettes:'Готовые палитры', clearPalette:'Убрать палитру',
            flipStrength:'Сила инверсии', temperature:'Температура (холоднее / теплее)', contrast:'Контраст',
            paletteStrength:'Сила раздельных цветов', roles:'Цвета по элементам', original:'Оригинал',
            roleColor:'Свой оттенок', lock:'Не изменять', exclude:'Исключения CSS',
            excludeHint:'ID и классы через запятую, например #my_panel, .my_widget. Общие наследуемые стили могут остаться.',
            role_bg:'Фон и панели', role_chat:'Фон чата', role_user:'Сообщения пользователя', role_bot:'Сообщения персонажа',
            role_text:'Основной текст', role_em:'Курсив', role_quote:'Цитаты', role_accent:'Акценты',
            role_button:'Кнопки (фон)', role_border:'Рамки', role_shadow:'Тени', role_other:'Прочие цвета',
        },
        en: {
            menuBtn: 'Light / dark theme', off: 'off', before: 'BEFORE', after: 'AFTER',
            sQuote: '"quoted text"', sItalic: 'italic', sRest: ' and plain text',
            light: 'Light', dark: 'Dark', tint: 'Tint', noTint: 'No tint', customColor: 'Custom color',
            sat: 'Saturation', bg: 'Background brightness', auto: 'Auto mode', manual: 'Manual',
            system: 'System', time: 'By time', lightFromTo: 'Light from / to',
            chat: 'Recolor chat content', chatHint: 'Turn off if you notice lag in very long chats',
            presets: 'Presets', name: 'Name', save: 'Save', export: 'Export', import: 'Import',
            invert: 'Switch dark ⇄ light', reset: 'Reset', presetN: 'Preset ',
            maxPresets: n => `Limit of ${n} presets reached — delete some`,
            chipLight: 'light', chipDark: 'dark', chipTint: 'tint', chipNone: 'none',
            myTheme: 'My theme', badFile: 'Could not read the file',
            noPresets: 'No valid presets in the file',
            imported: n => `Imported presets: ${n}`,
            prSearch:'Search looks',prAll:'All',prFav:'Favorites',prNoMatch:'No matching looks',prRename:'Rename',prCopy:'Duplicate',prCopySuffix:'copy',prUpdate:'Update from current look',prFavorite:'Toggle favorite',prBind:'Bind to current theme',prUnbind:'Unbind theme',prThemeMissing:'Could not identify the theme name',prThemeMismatch:n=>`This look is bound to “${n}”. Apply to the current theme?`,prDelete:n=>`Delete “${n}”?`,prReplace:n=>`Replace “${n}” with the current settings?`,prExists:'A look with this name already exists',prStorageError:'Could not save browser data',prExportOne:'Export look',prExportAll:'Entire collection',prExportCurrent:'Current look',prBackup:'Backup',prRestoreConfirm:'Restore settings and add looks from the backup? Existing looks will not be overwritten.',prImportReport:(a,d,k)=>`Added: ${a} · Duplicates: ${d} · Skipped: ${k}`,prExportTitle:'Export & backup',prCss:'CSS overlay',prFullCss:'CSS with source theme',prCssHint:'Place the overlay after the source theme. Full CSS includes source Custom CSS and known color variables. Chat content is not exported.',prCssConfirm:'Full CSS includes source Custom CSS, including resource URLs. Review the file before sharing.',prCssEmpty:'No active transformation to export',prImportBackup:'Settings restored',prMore:'Actions',prBindLabel:'Bind when saving',
            tabStudio:'Studio',tabPalettes:'Palettes',tabSettings:'Settings',atelierStatus:'Original theme',atelierActive:'Processing active',
            atelierAuto:'Auto',atelierPreview:'Comparison',atelierTune:'Fine tuning',atelierSave:'Save current look',
            atelierSaved:'Preset saved',atelierEmpty:'Your saved looks will appear here',atelierReset:'Reset appearance',
            atelierResetHint:'Restore original colors. Presets will be kept.',atelierResetConfirm:'Reset current Theme Flip settings? Presets will be kept.',
            atelierRoles:'Element editor',atelierRoleHint:'Enable a custom hue or lock the original color.',atelierManage:'Saved looks',
            atelierCurrent:'Current look',atelierCustom:'Custom palette',atelierNative:'No palette',atelierMore:'Advanced controls',
            atelierScope:'Processing scope',atelierTiming:'Automatic switching',atelierDelete:'Delete',atelierApply:'Apply',atelierVersion:'OKLCH color engine',
            advanced:'Color studio', palettes:'Ready-made palettes', clearPalette:'Clear palette',
            flipStrength:'Inversion strength', temperature:'Temperature (cool / warm)', contrast:'Contrast',
            paletteStrength:'Individual color strength', roles:'Colors by element', original:'Original',
            roleColor:'Custom hue', lock:'Keep original', exclude:'CSS exclusions',
            excludeHint:'Comma-separated IDs and classes, e.g. #my_panel, .my_widget. Inherited shared styles may remain.',
            role_bg:'Background & panels', role_chat:'Chat background', role_user:'User messages', role_bot:'Character messages',
            role_text:'Body text', role_em:'Italic', role_quote:'Quotes', role_accent:'Accents',
            role_button:'Buttons (background)', role_border:'Borders', role_shadow:'Shadows', role_other:'Other colors',
        },
    };
    function lang() {
        let stored;
        try { stored = localStorage.getItem('language'); } catch { /* storage unavailable */ }
        const l = String(stored || navigator.language || 'en').toLowerCase();
        return l.startsWith('ru') ? 'ru' : 'en';
    }
    function t(key, ...args) {
        const v = (I18N[lang()] || I18N.en)[key] ?? I18N.en[key] ?? key;
        return typeof v === 'function' ? v(...args) : v;
    }
    const STYLE_ID = 'theme-flip-style';
    const CHAT_STYLE_ID = 'theme-flip-chat-style';

    const ROLE_KEYS=['bg','chat','user','bot','text','em','quote','accent','button','border','shadow','other'];
    const ROLE_BASE={chat:'bg',user:'bg',bot:'bg',button:'bg',quote:'accent'};
    const BASE_ROLE=role=>ROLE_BASE[role]||role;
    const BASE_ADV=()=>({flip:100,temp:0,contrast:50,strength:80,colors:{},locks:[],exclude:[]});
    const PALETTES=[
        {name:'Black Cherry', c:['#4b2737','#351d2b','#774456','#5a3545','#e8d2dc','#d0a6b7','#df91ac','#b85b80','#914862','#886272','#452535','#b86e8b']},
        {name:'Rose Quartz', c:['#cba6b7','#d6bcc8','#e7b6c8','#cbb9d0','#f0dce4','#bb9db6','#dc809c','#a66b99','#c47c9a','#b79aab','#836277','#d5a5bd']},
        {name:'Poison Garden', c:['#32483a','#24392d','#48634e','#374d3b','#e2dfbd','#b2b99a','#b5c77a','#849c52','#536e48','#74836b','#26362a','#8b9b66']},
        {name:'Moonlight', c:['#46536d','#303d56','#617aa1','#465975','#dce5f4','#a6b6d8','#a5c5ee','#8c9fcf','#526d9a','#7486a0','#283953','#8d9fbd']},
        {name:'Porcelain', c:['#e8ddd7','#eee4dc','#d4e0ea','#e0cfd2','#544b50','#99888a','#9c6470','#7e91a8','#9daebb','#b2a1a0','#726168','#baa8a6']},
        {name:'Antique Gold', c:['#55432c','#403321','#826541','#6c5536','#e8d7b3','#c8b18a','#e3c181','#b99653','#a08047','#9b825d','#392d1e','#c3a273']},
        {name:'Ocean Pearl', c:['#3e6775','#2a4b60','#588c9a','#48758b','#e1ecec','#9bbbc5','#8ed8d3','#66b0bb','#4c8b9d','#789da4','#2e4c59','#92c7cd']},
        {name:'Velvet Noir', c:['#3d3049','#292333','#5c426b','#493952','#e6d9ea','#bdaccb','#d3a6e2','#a684bf','#805da0','#806d8e','#302339','#ac96bd']},
    ];
    const DEFAULTS = {
        adv: null,         // migrated to a fresh normalized object on load/reset
        mode: null,       // explicit desired polarity; null = legacy/native until selected
        chat: true,       // перекрашивать содержимое чата (style / inline-цвета в сообщениях)
        invert: true,     // менять светлая ⇄ тёмная (иначе только перекраска)
        sat: 100,         // насыщенность, %
        bgShift: 0,       // сдвиг яркости фона
        tintOn: false,    // тинт всей темы
        tint: '#8ec2f2',  // цвет тинта
        tintAmt: 80,      // сила тинта, %
        auto: 'off',      // off | system | time
        from: '07:00',    // «светлая» с ...
        to: '20:00',      // ... до
    };

    // Perceptual OKLCH palette tuning (lightness and chroma: 0..1).
    const TUNE = {
        lightBgTop: .985, lightBgSpan: .52, darkBgFloor: .105, darkBgSpan: .76,
        textContrast: 4.5, borderContrast: 3, tintHueMax: .82, shadowAlphaMul: .40,
        pageDeltaLight: -.035, pageDeltaDark: -.035,
    };

    const VARS = {
        bg: [
            '--SmartThemeBlurTintColor',
            '--SmartThemeChatTintColor',
            '--SmartThemeUserMesBlurTintColor',
            '--SmartThemeBotMesBlurTintColor',
        ],
        text: ['--SmartThemeBodyColor'],
        em: ['--SmartThemeEmColor'],
        accent: ['--SmartThemeQuoteColor', '--SmartThemeUnderlineColor'],
        border: ['--SmartThemeBorderColor'],
        shadow: ['--SmartThemeShadowColor'],
    };

    // ====== состояние ======
    const bounded = (v, fallback, min, max) => typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
    const validTime = v => typeof v === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(v);
    function sanitizeAdvanced(value){
        const p=value&&typeof value==='object'&&!Array.isArray(value)?value:{};
        const d=BASE_ADV(), colors={};
        for(const k of ROLE_KEYS){
            const v=p.colors?.[k];
            if(typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v))colors[k]=v.toLowerCase();
        }
        const entries=typeof p.exclude==='string'?p.exclude.split(','):Array.isArray(p.exclude)?p.exclude:[];
        return {flip:Math.round(bounded(p.flip,d.flip,0,100)),temp:Math.round(bounded(p.temp,d.temp,-100,100)),
            contrast:Math.round(bounded(p.contrast,d.contrast,0,100)),strength:Math.round(bounded(p.strength,d.strength,0,100)),
            colors,locks:ROLE_KEYS.filter(k=>Array.isArray(p.locks)&&p.locks.includes(k)),
            exclude:[...new Set(entries.filter(x=>typeof x==='string').map(x=>x.trim()).filter(x=>/^[#.][a-zA-Z_][\w-]{0,79}$/.test(x)))].slice(0,20)};
    }
    function freshSettings(){return {...DEFAULTS,adv:BASE_ADV()};}
    function advancedNonDefault(a){
        return a.flip!==100||a.temp!==0||a.contrast!==50||a.strength!==80||Object.keys(a.colors).length>0||a.locks.length>0||a.exclude.length>0;
    }
    let settings = loadSettings();
    let enabled = false;
    try { enabled = localStorage.getItem(LS_ENABLED) === '1'; } catch { /* storage unavailable */ }
    let active = false;                 // наш слой сейчас наложен
    let lastPlan = null;
    let lastBaseLight = false;
    let previewData = null;
    let lastWant = undefined;
    let ctx = { src: 'dark', target: 'light', S: null };
    let fullTimer = null, chatTimer = null, liveTimer = null, autoTimer = null;
    let lastChatCss = null;
    let chatPrimed = false;               // чат уже просканирован целиком
    let mq = null;

    function sanitizeSettings(value){
        const p=value&&typeof value==='object'&&!Array.isArray(value)?value:{};
        return {
            adv:sanitizeAdvanced(p.adv),
            mode:['light','dark'].includes(p.mode)?p.mode:null,
            chat:typeof p.chat==='boolean'?p.chat:DEFAULTS.chat,
            invert:typeof p.invert==='boolean'?p.invert:DEFAULTS.invert,
            tintOn:typeof p.tintOn==='boolean'?p.tintOn:DEFAULTS.tintOn,
            tint:typeof p.tint==='string'&&/^#[0-9a-f]{6}$/i.test(p.tint)?p.tint.toLowerCase():DEFAULTS.tint,
            sat:bounded(p.sat,DEFAULTS.sat,30,160),bgShift:bounded(p.bgShift,DEFAULTS.bgShift,-10,6),
            tintAmt:bounded(p.tintAmt,DEFAULTS.tintAmt,0,100),
            auto:['off','system','time'].includes(p.auto)?p.auto:DEFAULTS.auto,
            from:validTime(p.from)?p.from:DEFAULTS.from,to:validTime(p.to)?p.to:DEFAULTS.to,
        };
    }
    function loadSettings(){
        try{return sanitizeSettings(JSON.parse(localStorage.getItem(LS_SETTINGS)||'{}'));}
        catch{return freshSettings();}
    }
    function saveSettings(){
        try{localStorage.setItem(LS_SETTINGS,JSON.stringify(settings));return true;}catch{return false;}
    }
    function saveEnabled() {
        try { localStorage.setItem(LS_ENABLED, enabled ? '1' : '0'); } catch { /* ignore */ }
    }

    // ====== цвет: парсинг и конверсии ======
    const NAMED = { white: [255, 255, 255], black: [0, 0, 0] };

    function hslToRgb(h, s, l) {
        h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
        const k = n => (n + h / 30) % 12;
        const a = s * Math.min(l, 1 - l);
        const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
        return { r: 255 * f(0), g: 255 * f(8), b: 255 * f(4) };
    }

    function parseColor(str) {
        if (!str) return null;
        str = str.trim();
        const low = str.toLowerCase();
        if (Object.prototype.hasOwnProperty.call(NAMED, low)) return { r: NAMED[low][0], g: NAMED[low][1], b: NAMED[low][2], a: 1 };
        if (str[0] === '#') {
            let h = str.slice(1);
            if (!/^[0-9a-fA-F]+$/.test(h)) return null;
            if (h.length === 3 || h.length === 4) h = h.split('').map(c => c + c).join('');
            if (h.length !== 6 && h.length !== 8) return null;
            return {
                r: parseInt(h.slice(0, 2), 16),
                g: parseInt(h.slice(2, 4), 16),
                b: parseInt(h.slice(4, 6), 16),
                a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1,
            };
        }
        const alphaOf = (raw) => {
            if (raw === undefined) return 1;
            const v = parseFloat(raw);
            if (!Number.isFinite(v)) return 1;
            return clamp(String(raw).trim().endsWith('%') ? v / 100 : v, 0, 1);
        };
        let m = str.match(/^rgba?\(([^)]+)\)$/i);
        if (m) {
            const raw = m[1].split(/[\s,\/]+/).filter(Boolean);
            const p = raw.slice(0, 3).map(v => clamp(parseFloat(v) * (v.endsWith('%') ? 255 / 100 : 1), 0, 255));
            if (p.length < 3 || p.some(v => !Number.isFinite(v))) return null;
            return { r: p[0], g: p[1], b: p[2], a: alphaOf(raw[3]) };
        }
        m = str.match(/^hsla?\(([^)]+)\)$/i);
        if (m) {
            const raw = m[1].split(/[\s,\/]+/).filter(Boolean);
            const p = raw.slice(0, 3).map(parseFloat);
            if (p.length < 3 || p.some(isNaN)) return null;
            const unit = raw[0].toLowerCase();
            const hue = p[0] * (unit.endsWith('turn') ? 360 : unit.endsWith('grad') ? 0.9 : unit.endsWith('rad') ? 180 / Math.PI : 1);
            return { ...hslToRgb(hue, clamp(p[1], 0, 100), clamp(p[2], 0, 100)), a: alphaOf(raw[3]) };
        }
        // Literal CSS Color 4 forms; relative/contextual colors remain unchanged.
        m=str.match(/^(oklch|oklab|hwb)\(([^()]+)\)$/i);
        if(m){
            const raw=m[2].split(/[\s,\/]+/).filter(Boolean);
            if(raw.length<3||raw.length>4)return null;
            const p=raw.slice(0,3).map(parseFloat);
            if(p.some(v=>!Number.isFinite(v)))return null;
            const angle=(v,n)=>n*(v.endsWith('turn')?360:v.endsWith('grad')?.9:v.endsWith('rad')?180/Math.PI:1);
            const unit=(v,n,scale)=>v.endsWith('%')?n*scale/100:n;
            const a=alphaOf(raw[3]),kind=m[1].toLowerCase();
            if(kind==='hwb'){
                const w=clamp(p[1]/100,0,1),b=clamp(p[2]/100,0,1);
                if(w+b>=1){const g=255*w/(w+b);return {r:g,g,b:g,a};}
                const rgb=hslToRgb(angle(raw[0],p[0]),100,50);
                return {r:rgb.r*(1-w-b)+255*w,g:rgb.g*(1-w-b)+255*w,b:rgb.b*(1-w-b)+255*w,a};
            }
            const L=unit(raw[0],p[0],1),x=unit(raw[1],p[1],.4),y=unit(raw[2],p[2],.4);
            return lchToRgb(kind==='oklch'?{L,C:Math.max(0,x),H:angle(raw[2],p[2]),a}:{L,C:Math.hypot(x,y),H:Math.atan2(y,x)/rad,a});
        }
        return parseNamedColor(low);
    }
    const namedCache=new Map();
    let colorCanvas=null;
    function parseNamedColor(name){
        if(!/^[a-z]+$/.test(name)||/^(?:inherit|initial|unset|revert|currentcolor|transparent|canvas|canvastext|linktext|visitedtext|activetext|buttonface|buttontext|buttonborder|field|fieldtext|highlight|highlighttext|selecteditem|selecteditemtext|mark|marktext|graytext|accentcolor|accentcolortext)$/i.test(name))return null;
        if(namedCache.has(name))return namedCache.get(name);
        let result=null;
        if(typeof CSS!=='undefined'&&CSS.supports('color',name)&&typeof document!=='undefined'){
            try{
                colorCanvas||=document.createElement('canvas').getContext('2d');
                if(colorCanvas){colorCanvas.fillStyle='#010203';colorCanvas.fillStyle=name;
                    const v=colorCanvas.fillStyle;if(v.startsWith('#')&&v!=='#010203')result=parseColor(v);
                }
            }catch{}
        }
        if(namedCache.size>=512)namedCache.clear();
        namedCache.set(name,result);
        return result;
    }

    function rgbToHsl(r, g, b) {
        r /= 255; g /= 255; b /= 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h = 0, s = 0;
        const l = (max + min) / 2;
        if (max !== min) {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                default: h = (r - g) / d + 4;
            }
            h *= 60;
        }
        return { h, s: s * 100, l: l * 100 };
    }

    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    // OKLab D65 matrices, Björn Ottosson. Gamut mapping preserves hue and L.
    const rad=Math.PI/180, hue360=h=>((h%360)+360)%360;
    const srgbLinear=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;};
    const linearSrgb=v=>255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055);
    function rgbToLch(c){
        const r=srgbLinear(c.r),g=srgbLinear(c.g),b=srgbLinear(c.b);
        const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b);
        const m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b);
        const n=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
        const L=.2104542553*l+.7936177850*m-.0040720468*n;
        const A=1.9779984951*l-2.4285922050*m+.4505937099*n;
        const B=.0259040371*l+.7827717662*m-.8086757660*n;
        return {L,C:Math.hypot(A,B),H:hue360(Math.atan2(B,A)/rad),a:c.a??1};
    }
    function lchLinear(o){
        const A=o.C*Math.cos(o.H*rad),B=o.C*Math.sin(o.H*rad);
        const l=(o.L+.3963377774*A+.2158037573*B)**3;
        const m=(o.L-.1055613458*A-.0638541728*B)**3;
        const n=(o.L-.0894841775*A-1.2914855480*B)**3;
        return [4.0767416621*l-3.3077115913*m+.2309699292*n,
            -1.2684380046*l+2.6097574011*m-.3413193965*n,
            -.0041960863*l-.7034186147*m+1.7076147010*n];
    }
    const inGamut=rgb=>rgb.every(v=>v>=-1e-7&&v<=1+1e-7);
    function gamutMap(o){
        const x={L:clamp(o.L,0,1),C:clamp(o.C,0,.5),H:hue360(o.H),a:clamp(o.a??1,0,1)};
        if(inGamut(lchLinear(x)))return x;
        let lo=0,hi=x.C;
        for(let i=0;i<16;i++){const mid=(lo+hi)/2;if(inGamut(lchLinear({...x,C:mid})))lo=mid;else hi=mid;}
        return {...x,C:lo};
    }
    function lchToRgb(o){
        const x=gamutMap(o),[r,g,b]=lchLinear(x).map(v=>clamp(linearSrgb(clamp(v,0,1)),0,255));
        return {r,g,b,a:x.a};
    }
    const roundRgb=c=>({r:Math.round(c.r),g:Math.round(c.g),b:Math.round(c.b),a:c.a});
    const fmtRgb=c=>`rgba(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}, ${Number(c.a.toFixed(5))})`;
    const fmtObj=o=>fmtRgb(lchToRgb(o));
    const luminance=c=>.2126*srgbLinear(c.r)+.7152*srgbLinear(c.g)+.0722*srgbLinear(c.b);
    function composite(f,b){
        const a=f.a??1,ba=b.a??1,outA=a+ba*(1-a);
        if(!outA)return {r:0,g:0,b:0,a:0};
        return {r:(f.r*a+b.r*ba*(1-a))/outA,g:(f.g*a+b.g*ba*(1-a))/outA,b:(f.b*a+b.b*ba*(1-a))/outA,a:outA};
    }
    function contrast(f,b){
        const a=luminance(composite(f,b)),z=luminance(b);
        return (Math.max(a,z)+.05)/(Math.min(a,z)+.05);
    }
    function ensureContrast(o,backgrounds,min){
        if(!backgrounds?.length||o.a===0)return o;
        const score=x=>Math.min(...backgrounds.map(b=>contrast(roundRgb(lchToRgb(x)),b)));
        const start=gamutMap(o);
        if(score(start)>=min)return start;
        let best=start,bestScore=score(start),winner=null,distance=Infinity;
        for(const end of [0,1]){
            let prev=start.L;
            for(let i=1;i<=32;i++){
                const L=start.L+(end-start.L)*i/32,x=gamutMap({...o,L}),q=score(x);
                if(q>bestScore){best=x;bestScore=q;}
                if(q>=min){
                    let fail=prev,pass=L;
                    for(let j=0;j<12;j++){const mid=(fail+pass)/2;if(score(gamutMap({...o,L:mid}))>=min)pass=mid;else fail=mid;}
                    const d=Math.abs(pass-start.L);
                    if(d<distance){distance=d;winner=gamutMap({...o,L:pass});}
                    break;
                }
                prev=L;
            }
        }
        // Mixed/transparent backgrounds may make the requested ratio impossible.
        return winner||best;
    }
    function transformColor(role,c){
        const S=ctx.S,T=TUNE,base=rgbToLch(c);
        let {L,C,H,a}=base;
        if(a===0)return base;
        const flip=ctx.src!==ctx.target,light=ctx.target==='light';
        const semantic=role.startsWith('semantic-'),group=semantic?role.slice(9):role,kind=BASE_ROLE(group);
        if(S.locks.includes(group))return base;
        if(flip){
            switch(kind){
                case 'bg':L=light?T.lightBgTop-T.lightBgSpan*L:T.darkBgFloor+T.darkBgSpan*(1-L);C*=light?.65:.85;break;
                case 'text':L=clamp(1-L,light?.17:.45,light?.62:.96);break;
                case 'em':L=clamp(1-L,light?.24:.48,light?.65:.91);break;
                case 'accent':L=clamp(1-L,light?.34:.55,light?.67:.88);break;
                case 'border':L=light?.86-.42*L:.20+.55*(1-L);C*=.75;break;
                case 'shadow':if(light)a*=T.shadowAlphaMul;break;
            }
        }
        if(flip){const k=S.flip/100;L=base.L+(L-base.L)*k;C=base.C+(C-base.C)*k;a=base.a+(a-base.a)*k;}
        if(kind==='bg'&&S.bgShift)L=clamp(L+S.bgShift*.007,.025,.995);
        if(kind!=='shadow'&&!semantic){
            const k=S.tk;
            if(k>0){
                const delta=((S.th-H+540)%360)-180;
                H=C<.008?S.th:hue360(H+delta*k*T.tintHueMax);
                const cap={bg:.065,text:.035,em:.09,accent:.20,border:.09,other:.18}[kind]??.12;
                C=C*(1-k*.42)+Math.min(S.tc,cap)*k*.68;
            }
            C*=S.sat/100;
            // Temperature offsets the OKLab yellow/blue axis, not the hue wheel.
            if(S.temp){
                const A=C*Math.cos(H*rad),B=C*Math.sin(H*rad)+S.temp/100*(kind==='text'?.022:.046);
                C=Math.hypot(A,B);H=hue360(Math.atan2(B,A)/rad);
            }
        }
        // Per-role palette colors set hue/chroma without flattening lightness.
        // Status colors and locked groups deliberately ignore all palette overrides.
        const anchor=S.colors[group];
        if(anchor&&!semantic&&S.strength>0){
            const k=S.strength/100,delta=((anchor.H-H+540)%360)-180;
            if(anchor.C>.006)H=C<.008?anchor.H:hue360(H+delta*k);
            const cap={bg:.13,text:.08,em:.14,accent:.23,border:.13,shadow:.09,other:.20}[kind]??.16;
            C=C*(1-k)+Math.min(anchor.C,cap)*k;
        }
        return gamutMap({L,C,H,a});
    }
    const conversionCache=new Map();
    function convertLch(role,c,backgrounds=[]){
        const group=role.replace(/^semantic-/,''),kind=BASE_ROLE(group),S=ctx.S;
        const o=transformColor(role,c);
        if(S.locks.includes(group)||S.contrast===0||(ctx.src!==ctx.target&&S.flip===0&&!S.recolor))return o;
        const min=['text','em','accent'].includes(kind)?(S.contrast<=50?TUNE.textContrast*S.contrast/50:TUNE.textContrast+(7-TUNE.textContrast)*(S.contrast-50)/50):kind==='border'?(S.contrast<=50?TUNE.borderContrast*S.contrast/50:TUNE.borderContrast+(4.5-TUNE.borderContrast)*(S.contrast-50)/50):0;
        return min&&backgrounds.length?ensureContrast(o,backgrounds,min):o;
    }
    function convert(role,c,backgrounds=[]){
        const key=JSON.stringify([role,c,backgrounds]);
        if(conversionCache.has(key))return conversionCache.get(key);
        const result=fmtObj(convertLch(role,c,backgrounds));
        if(conversionCache.size>=4096)conversionCache.clear();
        conversionCache.set(key,result);
        return result;
    }

    // ====== цвета внутри Custom CSS / чата ======
    // Balanced token scanner. Never enter URL/data URIs, strings, unknown
    // functions (including relative colors), geometry or escaped identifiers.
    const COLOR_FUNCTION=/^(?:rgb|rgba|hsl|hsla|oklch|oklab|hwb)$/i;
    const COLOR_CONTAINER=/^(?:(?:repeating-)?(?:linear|radial|conic)-gradient|color-mix|drop-shadow|light-dark)$/i;
    const TEXT_PROPS=/^(?:color|caret-color|accent-color|fill|stroke|stop-color|flood-color|lighting-color|-webkit-text-fill-color|-webkit-text-stroke-color|text-decoration-color|column-rule-color)$/;
    const COLOR_PROPS=/^(?:background(?:-color|-image)?|(?:border|outline)(?:-[a-z]+)*-color|border-image(?:-source)?|box-shadow|text-shadow|filter|backdrop-filter|-webkit-filter|-webkit-backdrop-filter|-webkit-text-stroke|column-rule)$/i;
    function quotedEnd(v,i){
        const q=v[i];for(let j=i+1;j<v.length;j++){if(v[j]==='\\'){j++;continue;}if(v[j]===q)return j+1;}return v.length;
    }
    function commentEnd(v,i){const j=v.indexOf('*/',i+2);return j<0?v.length:j+2;}
    function functionEnd(v,i){
        let depth=1;
        for(let j=i+1;j<v.length;j++){
            if(v[j]==='"'||v[j]==="'"){j=quotedEnd(v,j)-1;continue;}
            if(v[j]==='/'&&v[j+1]==='*'){j=commentEnd(v,j)-1;continue;}
            if(v[j]==='\\'){j++;continue;}
            if(v[j]==='(')depth++;
            else if(v[j]===')'&&!--depth)return j+1;
        }return -1;
    }
    function rewriteColors(v,replace,depth=0){
        if(depth>24||v.length>2_000_000)return v;
        let out='',i=0;
        while(i<v.length){
            const ch=v[i];let end;
            if(ch==='"'||ch==="'"){end=quotedEnd(v,i);out+=v.slice(i,end);i=end;continue;}
            if(ch==='/'&&v[i+1]==='*'){end=commentEnd(v,i);out+=v.slice(i,end);i=end;continue;}
            if(ch==='\\'){const m=v.slice(i).match(/^\\(?:[0-9a-f]{1,6}\s?|[^\r\n])/i);end=i+(m?m[0].length:1);out+=v.slice(i,end);i=end;continue;}
            const number=v.slice(i).match(/^[+-]?(?:\d*\.\d+|\d+\.?\d*)(?:e[+-]?\d+)?(?:%|[a-z][\w-]*)?/i);
            if(number){out+=number[0];i+=number[0].length;continue;}
            const token=v.slice(i).match(/^(?:#[\w-]+|[-_a-zA-Z][\w-]*)/);
            if(!token){out+=ch;i++;continue;}
            const word=token[0];end=i+word.length;
            if(v[end]==='('&&!word.startsWith('#')){
                const finish=functionEnd(v,end);
                if(finish<0){out+=v.slice(i);break;}
                const raw=v.slice(i,finish),inner=v.slice(end+1,finish-1);
                if(COLOR_FUNCTION.test(word)){
                    const valid=!/[()]/.test(inner)&&!/^\s*from\b/i.test(inner);
                    out+=valid?replace(raw):raw;
                }else if(COLOR_CONTAINER.test(word)){
                    out+=word+'('+rewriteColors(inner,replace,depth+1)+')';
                }else if(word.toLowerCase()==='var'){
                    const m=inner.match(/^(\s*--[\w-]+\s*,)([\s\S]*)$/);
                    out+=m?word+'('+m[1]+rewriteColors(m[2],replace,depth+1)+')':raw;
                }else out+=raw;
                i=finish;continue;
            }
            // CSS escapes embedded in identifiers are not color keywords.
            if(v[end]==='\\'){out+=word;i=end;continue;}
            out+=word.startsWith('--')?word:replace(word);i=end;
        }
        return out;
    }
    const LONGHANDS = {
        background: ['background-color','background-image'],
        'border-image':['border-image-source'], '-webkit-text-stroke':['-webkit-text-stroke-color'],
        'border-block-color':['border-block-start-color','border-block-end-color'], 'border-inline-color':['border-inline-start-color','border-inline-end-color'],
        border: ['border-top-color','border-right-color','border-bottom-color','border-left-color'],
        'border-top': ['border-top-color'], 'border-right': ['border-right-color'],
        'border-bottom': ['border-bottom-color'], 'border-left': ['border-left-color'],
        'border-color': ['border-top-color','border-right-color','border-bottom-color','border-left-color'],
        outline: ['outline-color'], 'text-decoration': ['text-decoration-color'],
        'column-rule': ['column-rule-color'],
        'border-block': ['border-block-start-color','border-block-end-color'],
        'border-inline': ['border-inline-start-color','border-inline-end-color'],
        'border-block-start': ['border-block-start-color'], 'border-block-end': ['border-block-end-color'],
        'border-inline-start': ['border-inline-start-color'], 'border-inline-end': ['border-inline-end-color'],
    };
    function declarations(st) {
        const props = new Set();
        for (let i = 0; i < st.length; i++) {
            const prop = st[i];
            const expanded=LONGHANDS[prop];
            // CSSOM cannot expand shorthand values with unresolved var().
            if(expanded&&expanded.some(p=>st.getPropertyValue(p)))for(const p of expanded)props.add(p);
            else props.add(prop);
        }
        return [...props].map(p => [p, st.getPropertyValue(p)]).filter(([,v]) => v);
    }

    // Role-aware mapping; protect recognizable status hues.
    const semanticName=/(?:^|[-_\s.#])(?:error|danger|warning|success|valid|invalid|alert|positive|negative)(?=$|[-_\s.#:[\]])/i;
    const VAR_GROUP={'--SmartThemeChatTintColor':'chat','--SmartThemeUserMesBlurTintColor':'user','--SmartThemeBotMesBlurTintColor':'bot','--SmartThemeQuoteColor':'quote'};
    function variableGroup(name,role){const key=Object.keys(VAR_GROUP).find(k=>k.toLowerCase()===name.toLowerCase());return key?VAR_GROUP[key]:role;}
    let variableHints=new Map();
    const variableRole=(p)=>variableHints.get(p);
    function roleFor(prop,c,selector=''){
        const p=prop.toLowerCase(),o=rgbToLch(c);let role=null;
        if(p.startsWith('--')){
            for(const [kind,names] of Object.entries(VARS))if(names.some(n=>n.toLowerCase()===p)){role=variableGroup(p,kind);break;}
            if(!role){
                if(/(?:font|spacing|radius|width|height|duration|easing|z-index|mask|image|url|asset|icon-size|size|weight|family)(?:$|[-_])/.test(p)&&!/(?:color|gradient)/.test(p)&&!variableRole(prop))return null;
                if(/shadow/.test(p))role='shadow';
                else if(/border|outline|divider|stroke/.test(p))role='border';
                else if(/(?:background|surface|panel|(?:^|[-_])(?:bg|paper|raised|canvas|card)(?:$|[-_]))/.test(p))role='bg';
                else if(/italic|(?:^|[-_])em(?:$|[-_])/.test(p))role='em';
                else if(/quote/.test(p))role='quote';
                else if(/accent|link|highlight/.test(p))role='accent';
                else if(/text|foreground|(?:^|[-_])(?:fg|ink|muted|body)(?:$|[-_])/.test(p))role='text';
                else if(/(?:pigment|ornament|decor|foil|gold|glow|highlight|dialogue)/.test(p))role='accent';
                else if(/(?:^|[-_])(?:line|rim|edge|frame)(?:$|[-_])/.test(p))role='border';
                else if(semanticName.test(p))role='accent';
                else if(variableRole(prop))role=variableRole(prop);
                else if((ctx.src==='dark'?o.L:1-o.L)<.40)role='bg';
                else if((ctx.src==='dark'?o.L:1-o.L)>.62)role=o.C<.06?'text':'accent';
            }
        }else if(/shadow|filter/.test(p))role='shadow';
        else if(/^(?:stop|flood|lighting)-color$/.test(p))role='accent';
        else if(TEXT_PROPS.test(p))role=p==='fill'||p==='stroke'?'accent':o.C<.065?'text':'accent';
        else if(/border|outline|column-rule/.test(p))role='border';
        else if(/background/.test(p))role='bg';
        if(role==='bg'){
            if(/::(?:before|after)\b/.test(selector)&&/(?:mask|ornament|decor|pigment|divider|wave|corner|ribbon)/i.test(selector))role='accent';
            else if(/(?:user[-_ ]?(?:mes|msg|message)|is_user\s*=\s*['"]?true)/i.test(p+' '+selector))role='user';
            else if(/(?:(?:bot|assistant|character)[-_ ]?(?:mes|msg|message)|is_user\s*=\s*['"]?false)/i.test(p+' '+selector))role='bot';
            else if(/(?:^|[\s.#:_-])(?:button|menu_button|btn)(?:$|[\s.#:_-])/i.test(p+' '+selector))role='button';
            else if(/(?:^|[\s.#:_-])chat(?:$|[\s.#:_-])/i.test(p+' '+selector))role='chat';
        }else if(role==='text'||role==='accent'){
            if(/(?:^|[\s>+~.#:_-])(?:blockquote|q|quote)(?:$|[\s>+~.#:_-])/i.test(selector))role='quote';
            else if(/(?:^|[\s>+~.#:_-])(?:em|italic)(?:$|[\s>+~.#:_-])/i.test(selector))role='em';
        }
        if(!role&&hasRecolor(ctx.S))role='other';
        if(role&&(semanticName.test(p)||semanticName.test(selector))&&role!=='shadow')return 'semantic-'+role;
        return role;
    }
    function excludedSelector(selector){
        const tokens=selector.match(/[.#][a-zA-Z_][\w-]*/g)||[];
        return ctx.S.exclude.some(x=>tokens.includes(x));
    }
    function declarationBackground(st,selector=''){
        if(maskPaint(st))return [];
        const c=parseColor(st.getPropertyValue('background-color')),image=st.getPropertyValue('background-image');
        if(!c||c.a<.999||(image&&image!=='none'))return [];
        return [roundRgb(lchToRgb(transformColor(roleFor('background-color',c,selector)||'bg',c)))];
    }

    // возвращает новое значение или null, если менять нечего
    function convertValue(prop, value, selector='', backgrounds=[], roleOverride=null) {
        if (excludedSelector(selector)) return null;
        if(ctx.src===ctx.target&&!ctx.S.recolor)return null;
        if (!value || !(prop.startsWith('--') || TEXT_PROPS.test(prop) || COLOR_PROPS.test(prop))) return null;
        if(prop.startsWith('--')&&!variableRole(prop)&&/(?:font|family|content|asset|mask|image|url|spacing|radius|width|height|duration|easing|size|weight)(?:$|[-_])/i.test(prop)&&!/(?:color|gradient)/i.test(prop))return null;
        let changed = false;
        const out = rewriteColors(value, m => {
            const c = parseColor(m);
            if (!c || c.a === 0) return m;
            const role = roleOverride && !semanticName.test(selector) ? roleOverride : roleFor(prop, c, selector);
            if (!role || ctx.S.locks.includes(role.replace(/^semantic-/,''))) return m;
            const next = convert(role, c, backgrounds);
            const n=parseColor(next);
            if(n&&Math.abs(n.r-c.r)<.51&&Math.abs(n.g-c.g)<.51&&Math.abs(n.b-c.b)<.51&&Math.abs(n.a-c.a)<.00001)return m;
            changed = true;
            return next;
        });
        return changed ? out : null;
    }

    // Infer unknown custom-property roles from actual declarations, including
    // aliases. Explicit semantic names still win over inference.
    function maskPaint(st){
        for(const p of ['mask','mask-image','-webkit-mask','-webkit-mask-image']){
            const v=st.getPropertyValue(p);if(v&&v!=='none'&&!/^none\s*(?:,|$)/.test(v))return true;
        }return false;
    }
    function variableRefs(value){
        // Reuse the balanced scanner logic to avoid matching references in URLs or strings.
        const refs=new Set();let i=0;
        while(i<value.length){
            const ch=value[i];
            if(ch==='"'||ch==="'"){i=quotedEnd(value,i);continue;}
            if(ch==='/'&&value[i+1]==='*'){i=commentEnd(value,i);continue;}
            const m=value.slice(i).match(/^(url|var)\(/i);
            if(m){const end=functionEnd(value,i+m[0].length-1);if(end<0)break;
                if(m[1].toLowerCase()==='url'){i=end;continue;}
                const ref=value.slice(i+m[0].length,end-1).match(/^\s*(--[\w-]+)/);if(ref)refs.add(ref[1]);i+=m[0].length;continue;}
            i++;
        }return [...refs];
    }
    function collectVariableHints(rules){
        const counts=new Map(),edges=[];
        const add=(name,role,n=1)=>{if(!role)return;let m=counts.get(name);if(!m){m=new Map();counts.set(name,m);}m.set(role,(m.get(role)||0)+n);};
        const visit=(list,selector='',depth=0)=>{
            if(depth>24)return;
            for(const rule of list){
                const sel=rule.selectorText?selector+' '+rule.selectorText:selector;
                if(rule.style){
                    const masked=maskPaint(rule.style);
                    for(const [prop,value] of declarations(rule.style)){
                        const refs=variableRefs(value);if(!refs.length)continue;
                        if(prop.startsWith('--')){for(const r of refs)edges.push([prop,r]);continue;}
                        if(!TEXT_PROPS.test(prop)&&!COLOR_PROPS.test(prop))continue;
                        const kind=masked&&/^background/.test(prop)?'accent':roleFor(prop,{r:128,g:128,b:128,a:1},sel);
                        for(const ref of refs)add(ref,kind?.replace(/^semantic-/,''));
                    }
                }
                if(rule.cssRules&&!(typeof CSSKeyframesRule!=='undefined'&&rule instanceof CSSKeyframesRule))visit(Array.from(rule.cssRules),sel,depth+1);
            }
        };
        visit(rules);
        // Propagate alias usage without exponential counting or cycles.
        const direct=new Map([...counts].map(([k,m])=>[k,new Map(m)]));
        for(const [start,m] of direct){
            const queue=[start],seen=new Set([start]);
            for(let i=0;i<queue.length&&i<256;i++)for(const [a,b] of edges)if(a===queue[i]&&!seen.has(b)){
                seen.add(b);queue.push(b);for(const [role,n] of m)add(b,role,n);
            }
        }
        const result=new Map();
        for(const [name,m] of counts){const list=[...m].sort((a,b)=>b[1]-a[1]);if(list.length===1||list[0][1]>list[1][1])result.set(name,list[0][0]);}
        return result;
    }
    function splitSelectors(value){
        const result=[];let start=0,depth=0,brackets=0;
        for(let i=0;i<value.length;i++){
            const ch=value[i];
            if(ch==='"'||ch==="'"){i=quotedEnd(value,i)-1;continue;}
            if(ch==='\\'){i++;continue;}
            if(ch==='(')depth++;else if(ch===')')depth--;
            else if(ch==='[')brackets++;else if(ch===']')brackets--;
            else if(ch===','&&!depth&&!brackets){result.push(value.slice(start,i).trim());start=i+1;}
        }
        result.push(value.slice(start).trim());return result.filter(Boolean);
    }
    function scopeChatSelector(selector){
        return splitSelectors(selector).map(s=>{
            if(/^(?:html|body|:root|:host|&)(?=$|[\s.#:[>+~])/i.test(s))return '';
            if(/^#chat(?=$|[\s.#:[>+~])/.test(s)){
                if(/[+~]/.test(s))return '';
                return s;
            }
            // Only descend into #chat, never create root or sibling patches.
            if(/^[>+~]/.test(s))return '';
            return ':where(#chat) '+s;
        }).filter(Boolean).join(',');
    }
    function ruleToCss(rule,parent='',depth=0,chat=false,nested=false) {
        if(depth>24)return '';
        if(typeof CSSStyleRule!=='undefined'&&rule instanceof CSSStyleRule){
            let decl='';
            const st=rule.style,selector=parent+' '+rule.selectorText,bg=declarationBackground(st,selector),masked=maskPaint(st);
            for(const [prop,value] of declarations(st)){
                const out=convertValue(prop,value,selector,bg,masked&&/^background/.test(prop)?'accent':null);
                if(out)decl+=prop+':'+out+(st.getPropertyPriority(prop)==='important'?' !important':'')+';';
            }
            // Native CSS nesting: retain the original parent and relative selectors.
            const children=rule.cssRules?Array.from(rule.cssRules).map(r=>ruleToCss(r,selector,depth+1,chat,true)).join(''):'';
            const outputSelector=chat&&!nested?scopeChatSelector(rule.selectorText):rule.selectorText;
            return outputSelector&&(decl||children)?outputSelector+'{'+decl+children+'}':'';
        }
        if(typeof CSSKeyframesRule!=='undefined'&&rule instanceof CSSKeyframesRule){
            if(chat)return '';
            let any=false,frames='';
            for(const kf of Array.from(rule.cssRules)){
                let d='';
                // Retain every original declaration, including timing and transforms.
                for(let i=0;i<kf.style.length;i++){
                    const prop=kf.style[i],val=kf.style.getPropertyValue(prop),out=convertValue(prop,val);
                    if(out)any=true;d+=prop+':'+(out||val)+';';
                }
                frames+=kf.keyText+'{'+d+'}';
            }
            return any?'@keyframes '+rule.name+'{'+frames+'}':'';
        }
        // Never import/fetch another stylesheet, alter font faces, or copy resource URLs.
        // @layer is kept in place rather than flattened into a different cascade.
        if(rule.cssRules&&/^@(media|supports|layer|container|scope|starting-style)\b/i.test(rule.cssText)){
            const head=rule.cssText.slice(0,rule.cssText.indexOf('{')).trim();
            const inner=Array.from(rule.cssRules).map(r=>ruleToCss(r,parent,depth+1,chat,nested)).join('');
            return inner?head+'{'+inner+'}':'';
        }
        return '';
    }
    function sheetToCss(sheet,chat=false){
        let rules;try{rules=Array.from(sheet.cssRules);}catch{return '';}
        const previous=variableHints;
        try{variableHints=new Map();variableHints=collectVariableHints(rules);return rules.map(r=>ruleToCss(r,'',0,chat)).join('\n');}
        finally{variableHints=previous;}
    }

    // ====== слой стилей ======
    function setStyle(id, css) {
        let el = document.getElementById(id);
        if (!css) { el?.remove(); return; }
        if (!el) {
            el = document.createElement('style');
            el.id = id;
        }
        if (el.textContent !== css) el.textContent = css;
        if (el.parentNode !== document.head || el !== document.head.lastElementChild) document.head.appendChild(el); // всегда последним, чтобы перебивать остальные
    }

    function removeAll() {
        document.getElementById(STYLE_ID)?.remove();
        removeChat();
        active = false;
    }

    // ====== чат: <style> и inline-цвета в сообщениях ======
    // Работаем инкрементально: обрабатываем только новые узлы, а не весь чат,
    // и не чаще раза в 250 мс. Уже просмотренные элементы повторно не читаются.
    let ctxVer = 0;
    let paletteKey = '';
    let seen = new WeakMap();
    const colored = new Set();
    let styleCache = new WeakMap();
    const pendingNodes = new Set();
    let pendingFull = false, styleDirty = false, reconvert = false;
    let chatObserver = null, chatHostObserver = null, observedChat = null;

    // Keep an exact original when possible; merge external edits per declaration
    // instead of restoring an obsolete whole style attribute over another extension.
    function styleMap(raw) {
        const st = document.createElement('span').style;
        st.cssText = raw || '';
        const map = new Map();
        for (const [p,v] of declarations(st)) map.set(p, [v, st.getPropertyPriority(p)]);
        return { st, map };
    }
    function originalNow(el, state) {
        const raw = el.getAttribute('style');
        if (!state) return raw;
        if (raw === state.applied) return state.original;
        if (raw === null || state.original === state.applied) return raw;
        const base = styleMap(state.original);
        const old = styleMap(state.applied).map;
        const now = styleMap(raw).map;
        for (const p of new Set([...old.keys(), ...now.keys()])) {
            const a = old.get(p), b = now.get(p);
            if (a?.[0] === b?.[0] && a?.[1] === b?.[1]) continue;
            if (b) base.st.setProperty(p, b[0], b[1]); else base.st.removeProperty(p);
        }
        return base.st.cssText || (raw === null ? null : '');
    }
    function writeInline(el, raw) {
        if (el.getAttribute('style') === raw) return;
        if (raw === null) el.removeAttribute('style'); else el.setAttribute('style', raw);
    }
    function restoreInline(el) {
        const state = seen.get(el);
        if (state?.applied !== undefined) writeInline(el, originalNow(el, state));
        seen.delete(el);
        colored.delete(el);
    }
    function inlineOne(el, force = false) {
        if(ctx.S.exclude.some(x=>el.closest?.(x))){restoreInline(el);return;}
        const state = seen.get(el), raw = el.getAttribute('style');
        if (!force && state && raw === state.applied && state.ver === ctxVer) return;
        const original = originalNow(el, state);
        const st = document.createElement('span').style;
        st.cssText = original || '';
        let patches = 0;
        const user=el.closest?.('.mes')?.getAttribute('is_user');
        const selector=(el.id?'#'+el.id:'')+' '+Array.from(el.classList||[]).map(x=>'.'+x).join(' ')+' '+(el.tagName||'').toLowerCase()+(user==='true'||user==='false'?' [is_user='+user+']':'');
        const bg=declarationBackground(st,selector),masked=maskPaint(st);
        for (const [prop, value] of declarations(st)) {
            const out = convertValue(prop, value, selector, bg,masked&&/^background/.test(prop)?'accent':null);
            if (out) { st.setProperty(prop,out,st.getPropertyPriority(prop)); patches++; }
        }
        const applied = patches ? st.cssText : original;
        seen.set(el, { original, applied, ver: ctxVer });
        if (patches) colored.add(el); else colored.delete(el);
        writeInline(el, applied);
    }
    function scanNode(n) {
        const visit = el => {
            if (el.tagName === 'STYLE') { styleDirty = true; return; }
            inlineOne(el);
        };
        if (n.matches?.('style,[style]') || seen.has(n)) visit(n);
        n.querySelectorAll?.('style,[style]').forEach(visit);
    }
    function rebuildChatStyles() {
        if (!observedChat) return;
        let css = '';
        observedChat.querySelectorAll('style').forEach(st => {
            let c = styleCache.get(st);
            const source = st.textContent;
            if (!c || c.ver !== ctxVer || c.source !== source) {
                c = { ver: ctxVer, source, css: st.sheet ? sheetToCss(st.sheet,true) : '' };
                styleCache.set(st, c);
            }
            css += c.css + '\n';
        });
        if (css !== lastChatCss || (css.trim() && !document.getElementById(CHAT_STYLE_ID))) {
            lastChatCss = css;
            setStyle(CHAT_STYLE_ID, css.trim());
        }
        ensureChatOrder();
    }
    function ensureChatOrder() {
        const theme = document.getElementById(STYLE_ID), chat = document.getElementById(CHAT_STYLE_ID);
        if (theme && chat && (chat.compareDocumentPosition(theme) & 4)) document.head.appendChild(chat);
    }
    function chatWork() {
        if (!active || !settings.chat || !observedChat) { pendingNodes.clear(); pendingFull = false; return; }
        for (const el of colored) if (!observedChat.contains(el)) restoreInline(el);
        if (pendingFull) {
            pendingFull = false; chatPrimed = true;
            pendingNodes.clear();
            scanNode(observedChat);
            styleDirty = true;
        } else {
            for (const n of pendingNodes) if (observedChat.contains(n)) scanNode(n);
            pendingNodes.clear();
        }
        if (reconvert) {
            reconvert = false;
            for (const el of [...colored]) inlineOne(el);
            // Previously unchanged elements can become relevant under a new tint.
            observedChat.querySelectorAll('[style]').forEach(el => inlineOne(el));
        }
        if (styleDirty) { styleDirty = false; rebuildChatStyles(); }
    }
    function scheduleChatWork(delay = 250, trailing = false) {
        if (chatTimer) { if (!trailing) return; clearTimeout(chatTimer); }
        chatTimer = setTimeout(() => { chatTimer = null; chatWork(); }, delay);
    }
    function onChatMutations(records) {
        if (!active || !settings.chat) return;
        let work = false;
        for (const r of records) {
            if (r.type === 'attributes') {
                const state = seen.get(r.target);
                if(r.attributeName!=='style'){
                    if(r.attributeName==='id'||ctx.S.exclude.length||r.attributeName==='is_user'){
                        if(state)state.ver=-1;
                        r.target.querySelectorAll?.('[style]').forEach(el=>{const x=seen.get(el);if(x)x.ver=-1;});
                        pendingNodes.add(r.target);work=true;
                    }
                    continue;
                }
                if (state && r.target.getAttribute('style') === state.applied) continue;
                pendingNodes.add(r.target); work = true; continue;
            }
            const target = r.target.nodeType === 1 ? r.target : r.target.parentElement;
            if (target?.tagName === 'STYLE') { styleCache.delete(target); styleDirty = true; work = true; }
            for (const n of r.addedNodes) if (n.nodeType === 1) { pendingNodes.add(n); work = true; }
            for (const n of r.removedNodes) if (n.nodeType === 1) {
                work = true;
                if (n.tagName === 'STYLE' || n.querySelector?.('style')) styleDirty = true;
            }
        }
        if (pendingNodes.size > 300) { pendingNodes.clear(); pendingFull = true; }
        if (work) scheduleChatWork(250);
    }
    function removeChat() {
        chatObserver?.disconnect(); chatObserver = null;
        chatHostObserver?.disconnect(); chatHostObserver = null;
        observedChat = null;
        clearTimeout(chatTimer); chatTimer = null;
        pendingNodes.clear();
        pendingFull = false; styleDirty = false; reconvert = false;
        document.getElementById(CHAT_STYLE_ID)?.remove();
        lastChatCss = null;
        for (const el of [...colored]) restoreInline(el);
        seen = new WeakMap();
        chatPrimed = false;
        styleCache = new WeakMap();
    }
    function attachChat() {
        if (!active || !settings.chat) return;
        const chat = document.getElementById('chat');
        if (chat === observedChat && (chatObserver||chatHostObserver)) return;
        removeChat();
        observedChat = chat;
        if (chat) {
            chatObserver = new MutationObserver(onChatMutations);
            chatObserver.observe(chat, { childList: true, subtree: true, attributes: true, attributeFilter: ['style','class','id','is_user'], characterData: true });
            pendingFull = true;
        }
        if (document.body) {
            chatHostObserver = new MutationObserver(() => {
                if (observedChat?.isConnected && observedChat.id === 'chat') return;
                if (document.getElementById('chat') !== observedChat) { attachChat(); scheduleChatWork(0); }
            });
            chatHostObserver.observe(document.body, { childList: true, subtree: true });
        }
    }

    // ====== фон страницы ======
    // Полупрозрачные панели лежат поверх фона страницы. Если страница осталась
    // чёрной (или белой), панели выглядят серыми — перекрашиваем и её.
    function realImage(el) {
        const bi = getComputedStyle(el).backgroundImage;
        return !!bi && bi !== 'none' && !bi.includes('__transparent');
    }

    function pageBgCss(tint) {
        const layers = ['#bg1', '#bg_custom'].map(s => document.querySelector(s)).filter(Boolean);
        if (ctx.S.locks.includes('bg') || ctx.S.flip===0 || layers.some(realImage)) return ''; // настоящая картинка фона — не трогаем
        const t = transformColor('bg', { ...tint, a: 1 });
        t.L = clamp(t.L + ctx.S.flip/100*(ctx.target === 'light' ? TUNE.pageDeltaLight : TUNE.pageDeltaDark), .02, .98);
        const color = fmtObj(t);

        let css = '';
        const targets = [['html', document.documentElement], ['body', document.body]];
        for (const [sel, el] of targets) {
            if (!el||ctx.S.exclude.some(x=>el.matches?.(x))||realImage(el)) continue;
            const col = parseColor(getComputedStyle(el).backgroundColor);
            if (!col || col.a < 0.5) continue;
            const l=rgbToLch(col).L;
            const lx=ctx.src==='dark'?l:1-l;
            if(lx>.40)continue;
            css += `${sel}{background-color:${color} !important;}\n`;
        }
        return css;
    }

    // ====== план: что и куда превращаем ======
    function isDaytime() {
        const toMin = s => { const [h, m] = String(s).split(':').map(Number); return (h || 0) * 60 + (m || 0); };
        const now = new Date();
        const n = now.getHours() * 60 + now.getMinutes();
        const a = toMin(settings.from), b = toMin(settings.to);
        return a <= b ? (n >= a && n < b) : (n >= a || n < b);
    }

    function autoWant() {
        if (settings.auto === 'system' && window.matchMedia) {
            return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        }
        if (settings.auto === 'time') return isDaytime() ? 'light' : 'dark';
        return null;
    }

    function hasRecolor(d) {
        return d.recolor;
    }

    function plan(baseLight) {
        const src = baseLight ? 'light' : 'dark';
        const want = autoWant();
        let target = src;
        if (settings.invert) {
            if (want) target = want;
            else if (settings.mode) target = settings.mode;
            else if (enabled) target = src === 'dark' ? 'light' : 'dark';
        }
        const d=derive();
        if ((target===src||d.flip===0) && !hasRecolor(d)) return null;
        return { src, target };
    }

    function derive() {
        const tx = parseColor(settings.tint) || { r: 142, g: 194, b: 242, a: 1 };
        const tint=rgbToLch(tx),a=sanitizeAdvanced(settings.adv);
        const colors=Object.fromEntries(Object.entries(a.colors).map(([k,v])=>[k,rgbToLch(parseColor(v))]));
        const tk=settings.tintOn?clamp((+settings.tintAmt||0)/100,0,1):0;
        const recolor=settings.sat!==100||settings.bgShift!==0||tk>0||a.temp!==0||a.contrast!==50||(a.strength>0&&Object.keys(colors).length>0);
        return {
            flip:a.flip,temp:a.temp,contrast:a.contrast,strength:a.strength,colors,locks:a.locks,exclude:a.exclude,recolor,
            hue: 0,
            sat: +settings.sat || 0,
            bgShift: +settings.bgShift || 0,
            hasAccent: false,
            tk: settings.tintOn ? clamp((+settings.tintAmt || 0) / 100, 0, 1) : 0,
            th: tint.H,
            tc: tint.C,
        };
    }

    // ====== предпросмотр «до / после» ======
    function themeBackgrounds(cs,tint){
        const page=transformColor('bg',{...tint,a:1});
        if(ctx.src!==ctx.target&&!ctx.S.locks.includes('bg')&&ctx.S.flip>0)page.L=clamp(page.L+ctx.S.flip/100*(ctx.target==='light'?TUNE.pageDeltaLight:TUNE.pageDeltaDark),.02,.98);
        const base=roundRgb(lchToRgb(page));
        return VARS.bg.map(name=>{const c=parseColor(cs.getPropertyValue(name));return c?roundRgb(composite(lchToRgb(transformColor(variableGroup(name,'bg'),c)),base)):null;}).filter(Boolean);
    }
    function buildPreview(cs,backgrounds) {
        const items = {
            bg: ['--SmartThemeBlurTintColor', 'bg'],
            user: ['--SmartThemeUserMesBlurTintColor', 'bg'],
            bot: ['--SmartThemeBotMesBlurTintColor', 'bg'],
            text: ['--SmartThemeBodyColor', 'text'],
            quote: ['--SmartThemeQuoteColor', 'accent'],
            em: ['--SmartThemeEmColor', 'em'],
        };
        const bgc = parseColor(cs.getPropertyValue('--SmartThemeBlurTintColor'));
        const before = {}, after = {};
        for (const [k, [name, role]] of Object.entries(items)) {
            const c = parseColor(cs.getPropertyValue(name)) || bgc || { r: 128, g: 128, b: 128, a: 1 };
            before[k] = `rgb(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)})`;
            const o=convertLch(variableGroup(name,role),c,backgrounds);
            after[k]=fmtObj({...o,a:1});
        }
        return { before, after };
    }

    function renderPreview() {
        if (!previewData) return;
        for (const [id, key] of [['tf_pv_before', 'before'], ['tf_pv_after', 'after']]) {
            const el = document.getElementById(id);
            if (!el) continue;
            for (const [k, v] of Object.entries(previewData[key])) el.style.setProperty('--pv-' + k, v);
        }
    }

    // ====== применение ======
    let customCache = null, lastSourceVars='',lastConversionKey='';
    let applying=false;
    function doApply(o={}){
        if(applying)return;
        applying=true;
        try{
            const oldSheets=[STYLE_ID,CHAT_STYLE_ID].map(id=>document.getElementById(id)?.sheet).filter(Boolean);
            for(const sheet of oldSheets)sheet.disabled=true;
            try{applyFromSource(o);}finally{for(const sheet of oldSheets)sheet.disabled=false;}
        }catch(error){
            console.error('[Theme Flip] apply failed; restoring original theme',error);
            lastPlan=null;previewData=null;removeAll();updateUi();
        }finally{applying=false;}
    }
    function applyFromSource(o={}){
        const cs = getComputedStyle(document.documentElement);

        lastSourceVars=Object.values(VARS).flat().map(name=>{const c=parseColor(cs.getPropertyValue(name));return c?name+':'+fmtRgb(c)+';':'';}).join('');
        const tint = parseColor(cs.getPropertyValue('--SmartThemeBlurTintColor'));
        if (!tint) { lastPlan=null;previewData=null;lastSourceVars='';removeAll();updateUi();return; }
        const baseLight=rgbToLch(tint).L>.64;

        lastBaseLight = baseLight;
        if (enabled && !settings.mode && settings.auto === 'off' && settings.invert) {
            settings.mode = baseLight ? 'dark' : 'light'; saveSettings();
        }
        const p = plan(baseLight);
        lastPlan = p;
        lastWant = autoWant();

        // для превью считаем «что будет», даже если сейчас всё выключено
        const src = baseLight ? 'light' : 'dark';
        const pp = p || { src, target:src };
        ctx = { src: pp.src, target: pp.target, S: derive() };
        const S=ctx.S;
        const nextConversionKey=JSON.stringify([ctx.src,ctx.target,S,TUNE]);
        if(nextConversionKey!==lastConversionKey){conversionCache.clear();lastConversionKey=nextConversionKey;}
        const backgrounds=themeBackgrounds(cs,tint);
        previewData=buildPreview(cs,backgrounds);
        if (!p) { previewData.after={...previewData.before};removeAll();updateUi();return; }

        // 1) переменные --SmartTheme*
        let css = ':root{';
        for (const [role, names] of Object.entries(VARS)) {
            for (const name of names) {
                const c = parseColor(cs.getPropertyValue(name));
                if (!c) continue;
                const group=variableGroup(name,role);
                if(!S.locks.includes(group))css += `${name}:${convert(group,c,backgrounds)} !important;`;
            }
        }
        css += '}\n';
        // Restore known inherited ST variables inside explicitly excluded subtrees.
        if(S.exclude.length){
            const originals=Object.values(VARS).flat().map(name=>{const c=parseColor(cs.getPropertyValue(name));return c?`${name}:${fmtRgb(c)} !important;`:'';}).join('');
            css+=`${S.exclude.join(',')}{${originals}}\n`;
        }

        // 2) Custom CSS: reuse the last conversion if source and palette are unchanged.
        const key=JSON.stringify([ctx.src,ctx.target,S,TUNE,backgrounds]);
        const custom = document.getElementById('custom-style');
        const source = custom?.textContent;
        if (custom && custom.sheet) {
            if (!customCache || customCache.el !== custom || customCache.source !== source || customCache.key !== key || o.force) {
                customCache = { el: custom, source, key, css: sheetToCss(custom.sheet) };
            }
            css += customCache.css;
        } else customCache = null;

        // 3) фон страницы
        if (p.src !== p.target) css += pageBgCss(tint);

        setStyle(STYLE_ID, css);
        const newSheet=document.getElementById(STYLE_ID)?.sheet;if(newSheet)newSheet.disabled=false;
        const chatSheet=document.getElementById(CHAT_STYLE_ID)?.sheet;if(chatSheet)chatSheet.disabled=false;
        ensureChatOrder();
        active = true;

        // 4) сообщения чата (при движении ползунка — отложенно и не чаще раза в 250 мс)
        const changed = key !== paletteKey;
        if (changed) { paletteKey = key; ctxVer++; }
        if (!settings.chat) removeChat();
        else {
            attachChat();
            if (!chatPrimed) pendingFull = true;
            else if (changed || o.force) { reconvert = true; styleDirty = true; if (o.force) styleCache = new WeakMap(); }
            if (o.live) scheduleChatWork(400, true); else chatWork();
        }
        updateUi();
    }

    // плавный переход: View Transitions API, а если его нет — transition на всё
    let transitionToken=0;
    function transition(fn){
        const token=++transitionToken,run=()=>{if(token===transitionToken)fn();};
        const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if(!reduce&&typeof document.startViewTransition==='function'){
            try{const tr=document.startViewTransition(run);tr.finished?.catch(()=>{});tr.ready?.catch(()=>{});tr.updateCallbackDone?.catch(()=>{});return;}catch{}
        }
        run();
    }

    function refresh({ animate = false, live = false } = {}) {
        if (!live) { clearTimeout(liveTimer); liveTimer = null; }
        const run = () => doApply({ live, force: !live && !animate });
        if (animate) transition(run); else {transitionToken++;run();}
    }

    function refreshLive() {      // для ползунков: без анимации, с задержкой
        clearTimeout(liveTimer);
        liveTimer = setTimeout(() => { liveTimer = null; refresh({ animate: false, live: true }); }, 100);
    }

    // ====== кнопка и панель ======
    function updateUi() {
        const icon = document.querySelector('#theme_flip_button .fa-solid');
        const base = lastBaseLight ? 'light' : 'dark';
        const cur = lastPlan ? lastPlan.target : base;
        if (icon) {
            const light = cur === 'light';
            icon.classList.toggle('fa-sun', light);
            icon.classList.toggle('fa-moon', !light);
        }
        $('tf_mode_light')?.classList.toggle('tf-on', cur === 'light');
        $('tf_mode_dark')?.classList.toggle('tf-on', cur === 'dark');
        $('tf_mode_light')?.setAttribute('aria-pressed',String(cur==='light'));
        $('tf_mode_dark')?.setAttribute('aria-pressed',String(cur==='dark'));
        const status=$('tf_status');
        if(status){
            status.textContent=(active?t('atelierActive'):t('atelierStatus'))+' · '+t(cur)+(settings.auto!=='off'?' · '+t('atelierAuto'):'');
            status.classList.toggle('tf-live',active);
        }
        renderPreview();
    }

    function setPolarity(want) {
        const base = lastBaseLight ? 'light' : 'dark';
        if (settings.auto !== 'off') { settings.auto = 'off'; setupAuto(); }
        settings.invert = true;
        settings.mode = want;
        saveSettings();
        enabled = want !== base;
        saveEnabled();
        syncPanel();
        refresh({ animate: true });
    }

    function onButton() {
        const current = lastPlan?.target || (lastBaseLight ? 'light' : 'dark');
        setPolarity(current === 'light' ? 'dark' : 'light');
    }

    function addButton() {
        const menu = document.getElementById('extensionsMenu');
        if (!menu) return false;
        if (document.getElementById('theme_flip_button')) return true;
        const btn = document.createElement('div');
        btn.id = 'theme_flip_button';
        btn.className = 'list-group-item flex-container flexGap5';
        btn.innerHTML =
            '<div class="fa-solid fa-moon extensionsMenuExtensionButton"></div><span>' + t('menuBtn') + '</span>';
        btn.addEventListener('click', onButton);
        menu.appendChild(btn);
        updateUi();
        return true;
    }

    const $ = id => document.getElementById(id);
    const SWATCHES = ['#f2a0bd', '#b7a2f2', '#8ec2f2', '#8fe0c4', '#f2e08f', '#f2b48f'];

    function syncPanel() {
        if (!$('theme_flip_settings')) return;
        $('tf_invert').checked = !!settings.invert;
        $('tf_chat').checked = settings.chat !== false;
        $('tf_sat').value = settings.sat;
        $('tf_sat_v').textContent = settings.sat + '%';
        $('tf_bg').value = settings.bgShift;
        $('tf_bg_v').textContent = (settings.bgShift > 0 ? '+' : '') + settings.bgShift;
        $('tf_tint_amt').value = settings.tintAmt;
        $('tf_tint_amt').style.setProperty('--tf-tint', settings.tint);
        $('tf_tint_v').textContent = settings.tintOn ? settings.tintAmt + '%' : t('off');
        const known = SWATCHES.includes(settings.tint);
        document.querySelectorAll('#tf_sws .tf-sw[data-tint]').forEach(b => {
            const t = b.dataset.tint;
            const on=t === '' ? !settings.tintOn : (settings.tintOn && t === settings.tint);
            b.classList.toggle('tf-on',on);b.setAttribute('aria-pressed',String(on));
        });
        $('tf_tint_c').value = /^#[0-9a-fA-F]{6}$/.test(settings.tint) ? settings.tint : '#8ec2f2';
        $('tf_tint_c').parentElement.classList.toggle('tf-on', settings.tintOn && !known);
        document.querySelectorAll('#tf_auto_pills .tf-pill').forEach(b => {
            const on=b.dataset.auto===settings.auto;b.classList.toggle('tf-on',on);b.setAttribute('aria-pressed',String(on));
        });
        $('tf_from').value = settings.from;
        $('tf_to').value = settings.to;
        $('tf_time_row').hidden = settings.auto !== 'time';
        syncAdvanced();
    }

    const ADV_RANGES=[['flip','flipStrength',0,100],['temp','temperature',-100,100],['contrast','contrast',0,100],['strength','paletteStrength',0,100]];
    function choosePalette(index){
        const p=PALETTES[index];if(!p)return false;
        const a=sanitizeAdvanced(settings.adv);
        a.colors=Object.fromEntries(ROLE_KEYS.map((k,i)=>[k,p.c[i]]));
        // Palette colors are independent from the old global tint.
        settings.tintOn=false;settings.adv=a;return true;
    }
    function syncAdvanced(){
        if(!$('tf_advanced'))return;
        const a=sanitizeAdvanced(settings.adv);
        for(const [k] of ADV_RANGES){
            $('tf_adv_'+k).value=a[k];
            $('tf_adv_'+k+'_v').textContent=k==='contrast'?(a[k]===0?t('off'):a[k]===50?'4.5:1':(a[k]<50?4.5*a[k]/50:4.5+2.5*(a[k]-50)/50).toFixed(1)+':1'):a[k]+'%';
        }
        for(const k of ROLE_KEYS){
            const color=$('tf_ac_'+k),toggle=$('tf_ae_'+k),lock=$('tf_al_'+k);
            toggle.checked=!!a.colors[k];lock.checked=a.locks.includes(k);
            color.value=a.colors[k]||'#888888';color.disabled=lock.checked;toggle.disabled=lock.checked;
        }
        const ex=$('tf_exclude');if(document.activeElement!==ex)ex.value=a.exclude.join(', ');
        const selected=paletteIndex(a.colors);
        document.querySelectorAll('#tf_palettes [data-palette]').forEach(b=>{const on=+b.dataset.palette===selected;b.classList.toggle('tf-on',on);b.setAttribute('aria-pressed',String(on));});
        const label=$('tf_palette_name');if(label)label.textContent=selected>=0?PALETTES[selected].name:Object.keys(a.colors).length?t('atelierCustom'):t('atelierNative');
        const clear=$('tf_palette_clear');if(clear)clear.disabled=!Object.keys(a.colors).length;
    }
    const ATELIER_TABS=['studio','palettes','settings'];
    const ROLE_SECTIONS=[['role_bg',['bg','chat','user','bot','button']],['role_text',['text','em','quote','accent']],['role_border',['border','shadow','other']]];
    function paletteIndex(colors){
        return PALETTES.findIndex(p=>ROLE_KEYS.every((k,i)=>colors[k]===p.c[i]));
    }
    function selectAtelierTab(key,focus=false){
        if(!ATELIER_TABS.includes(key))key='studio';
        for(const tab of ATELIER_TABS){
            const button=$('tf_tab_'+tab),panel=$('tf_panel_'+tab),on=tab===key;
            if(button){button.classList.toggle('tf-on',on);button.setAttribute('aria-selected',String(on));button.tabIndex=on?0:-1;if(on&&focus)button.focus();}
            if(panel)panel.hidden=!on;
        }
    }
    function atelierRange(k,label,min,max,kind='sat'){
        return `<label class="tf-control"><span class="tf-h"><span>${t(label)}</span><output id="tf_adv_${k}_v" for="tf_adv_${k}"></output></span><input type="range" class="tf-range tf-r-${kind}" id="tf_adv_${k}" min="${min}" max="${max}" step="1"></label>`;
    }
    function advancedMarkup(){
        const palettes=PALETTES.map((p,i)=>`<button type="button" class="tf-palette" data-palette="${i}" aria-pressed="false"><span class="tf-palette-strip">${[0,2,4,6,7].map(j=>`<i style="background:${p.c[j]}"></i>`).join('')}</span><span class="tf-palette-label">${p.name}<i class="fa-solid fa-check" aria-hidden="true"></i></span></button>`).join('');
        const range=(key,kind)=>{const a=ADV_RANGES.find(x=>x[0]===key);return atelierRange(...a,kind);};
        const roles=k=>`<div class="tf-role"><span class="tf-role-name">${t('role_'+k)}</span><label class="tf-role-check" title="${t('roleColor')}"><input type="checkbox" id="tf_ae_${k}" aria-label="${t('role_'+k)}: ${t('roleColor')}"><i class="fa-solid fa-eye-dropper" aria-hidden="true"></i></label><input type="color" id="tf_ac_${k}" class="tf-colorbtn" aria-label="${t('role_'+k)}"><label class="tf-role-check tf-lock" title="${t('lock')}"><input type="checkbox" id="tf_al_${k}" aria-label="${t('role_'+k)}: ${t('lock')}"><i class="fa-solid fa-lock" aria-hidden="true"></i></label></div>`;
        const sections=ROLE_SECTIONS.map(([label,keys],i)=>`<details class="tf-role-section"${i===0?' open':''}><summary>${t(label)} <span>${keys.length}</span></summary><div>${keys.map(roles).join('')}</div></details>`).join('');
        const sws=SWATCHES.map(c=>`<button type="button" class="tf-sw" data-tint="${c}" style="background:${c}" title="${c}" aria-label="${c}" aria-pressed="false"></button>`).join('');
        const sample=id=>`<div class="tf-pv" id="${id}"><span class="tf-pvl">${id.endsWith('before')?t('before'):t('after')}</span><div class="tf-b tf-bu">${t('sQuote')}</div><div class="tf-b tf-bb"><em>${t('sItalic')}</em>${t('sRest')}</div><div class="tf-pv-compose" aria-hidden="true"><span></span><i class="fa-solid fa-paper-plane"></i></div></div>`;
        const tabs=ATELIER_TABS.map((key,i)=>`<button type="button" id="tf_tab_${key}" role="tab" aria-controls="tf_panel_${key}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-tab="${key}" class="tf-tab${i===0?' tf-on':''}"><i class="fa-solid ${['fa-sliders','fa-palette','fa-gear'][i]}" aria-hidden="true"></i><span>${t(['tabStudio','tabPalettes','tabSettings'][i])}</span></button>`).join('');
        return `<div class="tf-shell" id="tf_advanced">
          <div class="tf-masthead"><div class="tf-brand-mark" aria-hidden="true"><i class="fa-solid fa-circle-half-stroke"></i></div><div class="tf-brand"><strong>Theme Flip</strong><span> A T E L I E R </span></div><span class="tf-version">1.2.1</span></div>
          <div class="tf-status" id="tf_status" role="status">${t('atelierStatus')}</div>
          <div class="tf-tabs" id="tf_tabs" role="tablist" aria-label="Theme Flip">${tabs}</div>
          <section class="tf-panel" id="tf_panel_studio" role="tabpanel" aria-labelledby="tf_tab_studio">
            <div class="tf-seg"><button type="button" id="tf_mode_light" class="tf-segbtn" aria-pressed="false"><i class="fa-solid fa-sun" aria-hidden="true"></i> ${t('light')}</button><button type="button" id="tf_mode_dark" class="tf-segbtn" aria-pressed="false"><i class="fa-solid fa-moon" aria-hidden="true"></i> ${t('dark')}</button></div>
            <div class="tf-preview" aria-label="${t('atelierPreview')}">${sample('tf_pv_before')}${sample('tf_pv_after')}</div>
            <div class="tf-card"><div class="tf-h"><b>${t('tint')}</b><output id="tf_tint_v" for="tf_tint_amt"></output></div><div class="tf-sws" id="tf_sws"><button type="button" class="tf-sw tf-off" data-tint="" title="${t('noTint')}" aria-label="${t('noTint')}" aria-pressed="false"><i class="fa-solid fa-ban" aria-hidden="true"></i></button>${sws}<label class="tf-sw tf-custom" title="${t('customColor')}"><input type="color" id="tf_tint_c" aria-label="${t('customColor')}"></label></div><input type="range" id="tf_tint_amt" aria-label="${t('tint')}" class="tf-range tf-r-tint" min="0" max="100" step="1"></div>
            <div class="tf-card tf-controls"><label class="tf-control"><span class="tf-h"><span>${t('sat')}</span><output id="tf_sat_v" for="tf_sat"></output></span><input type="range" id="tf_sat" class="tf-range tf-r-sat" min="30" max="160" step="1"></label><label class="tf-control"><span class="tf-h"><span>${t('bg')}</span><output id="tf_bg_v" for="tf_bg"></output></span><input type="range" id="tf_bg" class="tf-range tf-r-bg" min="-10" max="6" step="1"></label></div>
            <details class="tf-card tf-fold"><summary>${t('atelierMore')}</summary><div class="tf-controls">${range('flip','bg')}${range('temp','temp')}${range('contrast','bg')}</div></details>
            <button type="button" id="tf_save_shortcut" class="tf-action tf-primary"><i class="fa-solid fa-bookmark" aria-hidden="true"></i> ${t('atelierSave')}</button>
          </section>
          <section class="tf-panel" id="tf_panel_palettes" role="tabpanel" aria-labelledby="tf_tab_palettes" hidden>
            <div class="tf-card"><div class="tf-h"><b>${t('palettes')}</b><button type="button" id="tf_palette_clear" class="tf-link">${t('clearPalette')}</button></div><div class="tf-palette-grid" id="tf_palettes">${palettes}</div><div class="tf-h tf-current"><span>${t('atelierCurrent')}</span><strong id="tf_palette_name"></strong></div>${range('strength','sat')}</div>
            <div class="tf-card"><div class="tf-h"><b>${t('atelierRoles')}</b></div><small>${t('atelierRoleHint')}</small><div class="tf-role-head"><span></span><span title="${t('roleColor')}"><i class="fa-solid fa-eye-dropper" aria-hidden="true"></i></span><span></span><span title="${t('lock')}"><i class="fa-solid fa-lock" aria-hidden="true"></i></span></div>${sections}</div>
            <div class="tf-card"><div class="tf-h"><b>${t('atelierManage')}</b><output id="tf_pr_count"></output></div><div class="tf-save-line"><input type="text" id="tf_pr_name" class="text_pole" maxlength="30" placeholder="${t('name')}" aria-label="${t('name')}"><button type="button" id="tf_pr_save" class="tf-action tf-primary">${t('save')}</button></div><label class="tf-pr-bind"><input type="checkbox" id="tf_pr_bind"><span>${t('prBindLabel')}</span></label><div class="tf-pr-toolbar"><input type="search" id="tf_pr_search" class="text_pole" placeholder="${t('prSearch')}" aria-label="${t('prSearch')}"><button type="button" id="tf_pr_fav" class="tf-action" aria-pressed="false" title="${t('prFav')}"><i class="fa-solid fa-star" aria-hidden="true"></i><span>${t('prFav')}</span></button></div><div class="tf-chips" id="tf_pr_list"></div></div>
            <details class="tf-card tf-fold"><summary>${t('prExportTitle')}</summary><div class="tf-actions tf-export-grid"><button type="button" id="tf_pr_export" class="tf-action">${t('prExportAll')} · JSON</button><button type="button" id="tf_pr_current" class="tf-action">${t('prExportCurrent')} · JSON</button><button type="button" id="tf_pr_backup" class="tf-action">${t('prBackup')} · JSON</button><button type="button" id="tf_pr_import" class="tf-action"><i class="fa-solid fa-upload" aria-hidden="true"></i> ${t('import')}</button><button type="button" id="tf_css_overlay" class="tf-action">${t('prCss')}</button><button type="button" id="tf_css_full" class="tf-action">${t('prFullCss')}</button><input type="file" id="tf_pr_file" accept=".json,application/json" hidden></div><small>${t('prCssHint')}</small></details>
          </section>
          <section class="tf-panel" id="tf_panel_settings" role="tabpanel" aria-labelledby="tf_tab_settings" hidden>
            <div class="tf-card"><div class="tf-h"><b>${t('atelierTiming')}</b></div><div class="tf-pills" id="tf_auto_pills"><button type="button" class="tf-pill" data-auto="off">${t('manual')}</button><button type="button" class="tf-pill" data-auto="system">${t('system')}</button><button type="button" class="tf-pill" data-auto="time">${t('time')}</button></div><div class="tf-time-row" id="tf_time_row" hidden><span>${t('lightFromTo')}</span><input type="time" id="tf_from" class="text_pole" aria-label="${t('lightFromTo')} 1"><input type="time" id="tf_to" class="text_pole" aria-label="${t('lightFromTo')} 2"></div></div>
            <div class="tf-card"><div class="tf-h"><b>${t('atelierScope')}</b></div><label class="tf-setting"><span>${t('invert')}</span><input type="checkbox" id="tf_invert"></label><label class="tf-setting"><span>${t('chat')}<small>${t('chatHint')}</small></span><input type="checkbox" id="tf_chat"></label><label class="tf-control"><b>${t('exclude')}</b><input id="tf_exclude" class="text_pole" type="text" maxlength="1600" placeholder="#my_panel, .my_widget"><small>${t('excludeHint')}</small></label></div>
            <div class="tf-card"><b>${t('atelierReset')}</b><small>${t('atelierResetHint')}</small><button type="button" id="tf_reset" class="tf-action"><i class="fa-solid fa-rotate-left" aria-hidden="true"></i> ${t('reset')}</button></div>
            <div class="tf-footer">${t('atelierVersion')} · v1.2.1</div>
          </section>
        </div>`;
    }
    function bindAtelier(){
        const tabs=$('tf_tabs');
        tabs.addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)selectAtelierTab(b.dataset.tab);});
        tabs.addEventListener('keydown',e=>{
            const b=e.target.closest('[data-tab]');if(!b)return;
            let i=ATELIER_TABS.indexOf(b.dataset.tab);
            if(e.key==='ArrowRight')i=(i+1)%ATELIER_TABS.length;
            else if(e.key==='ArrowLeft')i=(i+ATELIER_TABS.length-1)%ATELIER_TABS.length;
            else if(e.key==='Home')i=0;else if(e.key==='End')i=ATELIER_TABS.length-1;else return;
            e.preventDefault();selectAtelierTab(ATELIER_TABS[i],true);
        });
        $('tf_save_shortcut').addEventListener('click',()=>{selectAtelierTab('palettes');const input=$('tf_pr_name');input.focus();input.scrollIntoView?.({block:'nearest'});});
    }
    function bindAdvanced(changed){
        $('tf_palettes').addEventListener('click',e=>{const b=e.target.closest('[data-palette]');if(b&&choosePalette(+b.dataset.palette))changed(false);});
        $('tf_palette_clear').addEventListener('click',()=>{settings.adv.colors={};changed(false);});
        for(const [k] of ADV_RANGES)$('tf_adv_'+k).addEventListener('input',e=>{settings.adv[k]=+e.target.value;changed(false);});
        for(const k of ROLE_KEYS){
            $('tf_ac_'+k).addEventListener('input',e=>{settings.adv.colors[k]=e.target.value;changed(false);});
            $('tf_ae_'+k).addEventListener('change',e=>{if(e.target.checked)settings.adv.colors[k]=$('tf_ac_'+k).value;else delete settings.adv.colors[k];changed(false);});
            $('tf_al_'+k).addEventListener('change',e=>{settings.adv.locks=settings.adv.locks.filter(x=>x!==k);if(e.target.checked)settings.adv.locks.push(k);changed(false);});
        }
        $('tf_exclude').addEventListener('change',e=>{settings.adv.exclude=sanitizeAdvanced({exclude:e.target.value}).exclude;e.target.value=settings.adv.exclude.join(', ');changed(false);});
    }
    function buildPanel() {
        const host = $('extensions_settings2') || $('extensions_settings');
        if (!host) return false;
        if ($('theme_flip_settings')) return true;

        const wrap=document.createElement('div');
        wrap.id='theme_flip_settings';
        wrap.className='extension_container';
        wrap.innerHTML=`<div class="inline-drawer"><div class="inline-drawer-toggle inline-drawer-header"><b>Theme Flip · Atelier</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div></div><div class="inline-drawer-content">${advancedMarkup()}</div></div>`;
        host.appendChild(wrap);

        const changed = (animate) => { saveSettings(); syncPanel(); animate ? refresh({ animate: true }) : refreshLive(); };
        bindAdvanced(changed);
        bindAtelier();

        $('tf_mode_light').addEventListener('click', () => setPolarity('light'));
        $('tf_mode_dark').addEventListener('click', () => setPolarity('dark'));
        $('tf_chat').addEventListener('change', e => {
            settings.chat = e.target.checked;
            saveSettings();
            if (!settings.chat) removeChat();
            else if (active) { attachChat(); pendingFull = true; chatWork(); }
        });
        $('tf_invert').addEventListener('change', e => { settings.invert = e.target.checked; changed(true); });

        $('tf_sws').addEventListener('click', e => {
            const b = e.target.closest('.tf-sw[data-tint]');
            if (!b) return;
            if (b.dataset.tint === '') settings.tintOn = false;
            else { settings.tint = b.dataset.tint; settings.tintOn = true; }
            changed(false);
        });
        $('tf_tint_c').addEventListener('input', e => {
            settings.tint = e.target.value; settings.tintOn = true; changed(false);
        });
        $('tf_tint_amt').addEventListener('input', e => {
            settings.tintAmt = +e.target.value; settings.tintOn = settings.tintAmt > 0 || settings.tintOn; changed(false);
        });
        $('tf_sat').addEventListener('input', e => { settings.sat = +e.target.value; changed(false); });
        $('tf_bg').addEventListener('input', e => { settings.bgShift = +e.target.value; changed(false); });
        $('tf_auto_pills').addEventListener('click', e => {
            const b = e.target.closest('.tf-pill');
            if (!b) return;
            settings.auto = b.dataset.auto;
            saveSettings(); setupAuto(); syncPanel(); refresh({ animate: true });
        });
        $('tf_from').addEventListener('change', e => { settings.from = e.target.value || DEFAULTS.from; changed(true); });
        $('tf_to').addEventListener('change', e => { settings.to = e.target.value || DEFAULTS.to; changed(true); });
        $('tf_reset').addEventListener('click', () => {
            if(!window.confirm(t('atelierResetConfirm')))return;
            settings = freshSettings();
            enabled = false; saveEnabled();
            saveSettings(); setupAuto(); syncPanel(); refresh({ animate: true });
        });

        $('tf_pr_save').addEventListener('click', savePresetFromUi);
        $('tf_pr_name').addEventListener('keydown', e => { if (e.key === 'Enter') savePresetFromUi(); });
        $('tf_pr_export').addEventListener('click',()=>exportPresets());
        $('tf_pr_current').addEventListener('click',()=>exportPresets([currentPreset(t('myTheme'))],'theme-flip-current'));
        $('tf_pr_backup').addEventListener('click',exportBackup);
        $('tf_css_overlay').addEventListener('click',()=>exportCss(false));
        $('tf_css_full').addEventListener('click',()=>exportCss(true));
        $('tf_pr_search').addEventListener('input',renderPresets);
        $('tf_pr_fav').addEventListener('click',e=>{favoritesOnly=!favoritesOnly;e.currentTarget.setAttribute('aria-pressed',String(favoritesOnly));e.currentTarget.classList.toggle('tf-on',favoritesOnly);renderPresets();});
        $('tf_pr_import').addEventListener('click', () => $('tf_pr_file').click());
        $('tf_pr_file').addEventListener('change', async e => {
            const f = e.target.files && e.target.files[0];
            try { if (f) { if (f.size > 1024 * 1024) throw Error('File too large'); importText(await f.text()); } }
            catch { notify('error', t('badFile')); }
            finally { e.target.value = ''; }
        });
        $('tf_pr_list').addEventListener('click',e=>{
            const action=e.target.closest('[data-action]'),chip=e.target.closest('.tf-chip');
            if(!action||!chip)return;
            handlePresetAction(+chip.dataset.i,action.dataset.action);
        });

        syncPanel();
        renderPresets();
        updateUi();
        return true;
    }

    // ====== пресеты: маленький «рецепт» перекраски (≈60 байт), а не копия темы ======
    function cleanName(v,max=30){return typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,max):'';}
    function sanitizePreset(p) {
        if(!p||typeof p!=='object'||Array.isArray(p))return null;
        const n=cleanName(p.n);if(!n)return null;
        const x=sanitizeAdvanced(p.x),theme=cleanName(p.theme,120);
        return {
            n,m:p.m==='l'||p.m==='d'?p.m:'',
            t:typeof p.t==='string'&&/^#[0-9a-f]{6}$/i.test(p.t)?p.t.toLowerCase():'',
            a:Math.round(bounded(p.a,0,0,100)),s:Math.round(bounded(p.s,100,30,160)),b:Math.round(bounded(p.b,0,-10,6)),
            ...(advancedNonDefault(x)?{x}:{}),...(p.fav===true?{fav:true}:{}),...(theme?{theme}:{}),
            ...(p.inv===false?{inv:false}:{}),
        };
    }
    function loadPresets(){
        try{const a=JSON.parse(localStorage.getItem(LS_PRESETS)||'[]');return (Array.isArray(a)?a:[]).map(sanitizePreset).filter(Boolean).slice(0,MAX_PRESETS);}
        catch{return [];}
    }
    function storePresets(list){
        try{localStorage.setItem(LS_PRESETS,JSON.stringify(list.slice(0,MAX_PRESETS)));return true;}
        catch{notify('error',t('prStorageError'));return false;}
    }
    function currentThemeName(){
        const el=document.getElementById('themes');
        return cleanName(el?.value,120);
    }
    function currentPreset(name){
        const base=lastBaseLight?'light':'dark',cur=plan(lastBaseLight)?.target||base;
        return sanitizePreset({n:name,m:cur==='light'?'l':'d',t:settings.tintOn?settings.tint:'',a:settings.tintAmt,s:settings.sat,b:settings.bgShift,x:settings.adv,inv:settings.invert});
    }
    const nameKey=n=>n.normalize('NFKC').toLowerCase();
    const findName=(list,name)=>list.findIndex(x=>nameKey(x.n)===nameKey(name));
    function uniqueName(list,base){
        base=cleanName(base)||'Preset';
        if(findName(list,base)<0)return base;
        for(let i=2;i<=MAX_PRESETS+2;i++){
            const suffix=' ('+i+')',n=base.slice(0,30-suffix.length)+suffix;
            if(findName(list,n)<0)return n;
        }
        return null;
    }
    function duplicateName(list,base,suffix){
        const tail=' — '+suffix;return uniqueName(list,base.slice(0,30-tail.length)+tail);
    }
    function mergePreset(list,p){
        const i=findName(list,p.n);
        if(i>=0){list[i]=p;return true;}
        if(list.length>=MAX_PRESETS)return false;
        list.push(p);return true;
    }
    function presetRecipe(p){
        const {n,fav,...recipe}=p;
        return JSON.stringify(recipe);
    }
    function mergeImported(list,incoming){
        let added=0,duplicates=0,skipped=0;
        for(const raw of incoming){
            const p=sanitizePreset(raw);
            if(!p){skipped++;continue;}
            const i=findName(list,p.n);
            if(i>=0&&presetRecipe(list[i])===presetRecipe(p)){duplicates++;continue;}
            if(list.length>=MAX_PRESETS){skipped++;continue;}
            const n=uniqueName(list,p.n);if(!n){skipped++;continue;}
            list.push({...p,n});added++;
        }
        return {added,duplicates,skipped};
    }
    function notify(kind,msg){if(window.toastr&&window.toastr[kind])window.toastr[kind](msg,'Theme Flip');}
    function savePresetFromUi(){
        const list=loadPresets();let name=cleanName($('tf_pr_name').value);
        if(!name){let i=1;while(findName(list,t('presetN')+i)>=0)i++;name=t('presetN')+i;}
        const i=findName(list,name),old=list[i],p=currentPreset(name);
        if(i>=0&&!window.confirm(t('prReplace',old.n)))return;
        if(i<0&&list.length>=MAX_PRESETS){notify('warning',t('maxPresets',MAX_PRESETS));return;}
        if(old?.fav)p.fav=true;
        if($('tf_pr_bind').checked){
            const theme=currentThemeName();if(!theme){notify('warning',t('prThemeMissing'));return;}p.theme=theme;
        }else if(old?.theme)p.theme=old.theme;
        if(!mergePreset(list,p)||!storePresets(list))return;
        $('tf_pr_name').value='';renderPresets();notify('success',t('atelierSaved'));
    }
    function applyPreset(p){
        if(p.theme&&p.theme!==currentThemeName()&&!window.confirm(t('prThemeMismatch',p.theme)))return false;
        const base=lastBaseLight?'light':'dark';
        settings.tintOn=!!p.t;if(p.t)settings.tint=p.t;
        settings.tintAmt=p.a;settings.sat=p.s;settings.bgShift=p.b;settings.adv=sanitizeAdvanced(p.x);
        settings.invert=p.inv!==false;
        settings.mode=p.m?p.m==='l'?'light':'dark':null;
        enabled=!!(settings.mode&&settings.mode!==base);saveEnabled();
        if(settings.auto!=='off'){settings.auto='off';setupAuto();}
        saveSettings();syncPanel();refresh({animate:true});return true;
    }
    let favoritesOnly=false;
    function filteredPresets(list,query='',onlyFav=false){
        const q=nameKey(query.trim());
        return list.map((p,i)=>({p,i})).filter(({p})=>(!onlyFav||p.fav)&&(!q||nameKey(p.n+' '+(p.theme||'')).includes(q))).sort((a,b)=>Number(!!b.p.fav)-Number(!!a.p.fav)||a.i-b.i);
    }
    function makeAction(action,label,icon){
        const b=document.createElement('button');b.type='button';b.dataset.action=action;b.className='tf-pr-action';b.title=label;b.setAttribute('aria-label',label);
        const i=document.createElement('i');i.className='fa-solid '+icon;i.setAttribute('aria-hidden','true');b.append(i);return b;
    }
    function renderPresets(){
        const box=$('tf_pr_list');if(!box)return;
        const list=loadPresets(),rows=filteredPresets(list,$('tf_pr_search')?.value||'',favoritesOnly);
        box.textContent='';
        if(!rows.length){const empty=document.createElement('small');empty.className='tf-empty';empty.textContent=t(list.length?'prNoMatch':'atelierEmpty');box.appendChild(empty);}
        for(const {p,i} of rows){
            const chip=document.createElement('div');chip.className='tf-chip';chip.dataset.i=i;
            const main=document.createElement('div');main.className='tf-pr-main';
            const apply=document.createElement('button');apply.type='button';apply.className='tf-chip-apply';apply.dataset.action='apply';apply.title=t('atelierApply')+': '+p.n;
            const dot=document.createElement('i');dot.className='tf-dot';
            const color=p.t||p.x?.colors?.accent||p.x?.colors?.bg;if(color)dot.style.background=color;
            const labels=document.createElement('span');labels.className='tf-pr-labels';const name=document.createElement('span');name.textContent=p.n;labels.append(name);
            if(p.theme){const tag=document.createElement('small');tag.textContent=p.theme;labels.append(tag);}
            const mode=document.createElement('i');mode.className='fa-solid '+(p.inv===false?'fa-palette':p.m==='l'?'fa-sun':'fa-moon');mode.setAttribute('aria-hidden','true');
            apply.append(dot,labels,mode);
            const star=makeAction('favorite',t('prFavorite'),'fa-star');star.classList.toggle('tf-on',!!p.fav);star.setAttribute('aria-pressed',String(!!p.fav));
            const details=document.createElement('details');details.className='tf-pr-more';
            const summary=document.createElement('summary');summary.title=t('prMore');summary.setAttribute('aria-label',t('prMore'));summary.textContent='⋯';details.append(summary);
            const actions=document.createElement('div');actions.className='tf-pr-menu';
            for(const [a,label,icon] of [['rename','prRename','fa-pen'],['update','prUpdate','fa-rotate'],['duplicate','prCopy','fa-copy'],['bind',p.theme?'prUnbind':'prBind','fa-link'],['export','prExportOne','fa-download'],['delete','atelierDelete','fa-trash']]){
                const b=makeAction(a,t(label),icon);const span=document.createElement('span');span.textContent=t(label);b.append(span);actions.append(b);
            }
            details.append(actions);main.append(apply,star);chip.append(main,details);box.append(chip);
        }
        const cnt=$('tf_pr_count');if(cnt)cnt.textContent=rows.length===list.length?list.length+'/'+MAX_PRESETS:rows.length+' / '+list.length;
    }
    function handlePresetAction(i,action){
        const list=loadPresets(),p=list[i];if(!p)return;
        if(action==='apply'){applyPreset(p);return;}
        if(action==='export'){exportPresets([p],'theme-flip-'+safeFilename(p.n));return;}
        if(action==='favorite'){if(p.fav)delete p.fav;else p.fav=true;}
        else if(action==='rename'){
            const n=cleanName(window.prompt(t('prRename'),p.n));if(!n||n===p.n)return;
            const found=findName(list,n);if(found>=0&&found!==i){notify('warning',t('prExists'));return;}p.n=n;
        }else if(action==='update'){
            if(!window.confirm(t('prReplace',p.n)))return;
            list[i]={...currentPreset(p.n),...(p.fav?{fav:true}:{}),...(p.theme?{theme:p.theme}:{})};
        }else if(action==='duplicate'){
            if(list.length>=MAX_PRESETS){notify('warning',t('maxPresets',MAX_PRESETS));return;}
            const n=duplicateName(list,p.n,t('prCopySuffix'));if(!n)return;list.push({...p,n});
        }else if(action==='bind'){
            if(p.theme)delete p.theme;else{const name=currentThemeName();if(!name){notify('warning',t('prThemeMissing'));return;}p.theme=name;}
        }else if(action==='delete'){
            if(!window.confirm(t('prDelete',p.n)))return;list.splice(i,1);
        }else return;
        if(storePresets(list))renderPresets();
    }
    function safeFilename(s){return cleanName(s,80).replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_').replace(/[. ]+$/g,'')||'preset';}
    function downloadText(content,name,type){
        const blob=new Blob([content],{type}),a=document.createElement('a'),url=URL.createObjectURL(blob);
        a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
    function presetPayload(list){
        return {themeFlip:list.some(p=>p.fav||p.theme||p.inv===false)?3:list.some(p=>p.x)?2:1,presets:list};
    }
    function exportPresets(list=loadPresets(),filename='theme-flip-presets'){
        if(!list.length)list=[currentPreset(t('myTheme'))];
        downloadText(JSON.stringify(presetPayload(list),null,2),filename+'.json','application/json');
    }
    function backupPayload(){return {themeFlip:3,kind:'backup',settings:sanitizeSettings(settings),enabled:!!enabled,presets:loadPresets()};}
    function exportBackup(){downloadText(JSON.stringify(backupPayload(),null,2),'theme-flip-backup.json','application/json');}
    function cssSnapshot(source,overlay,vars,full){
        const header='/* Theme Flip 1.2.1 — '+(full?'source Custom CSS + color layer':'color overlay')+'. Chat content excluded. */\n';
        const clean=String(source||'').trim();
        if(!full)return header+String(overlay||'').trim()+'\n';
        // @import rules must stay at the start; append the base variables after the source.
        // Put base vars before the final overlay so locked/native colors remain available.
        return header+(clean?clean+'\n\n':'')+(vars?':where(:root){'+vars+'}\n\n':'')+String(overlay||'').trim()+'\n';
    }
    function exportCss(full){
        if(full&&!window.confirm(t('prCssConfirm')))return;
        clearTimeout(liveTimer);liveTimer=null;transitionToken++;
        doApply({force:true});
        const layer=document.getElementById(STYLE_ID)?.textContent||'';
        if(!full&&!layer.trim()){notify('warning',t('prCssEmpty'));return;}
        const source=full?(document.getElementById('custom-style')?.textContent||''):'';
        const vars=full?lastSourceVars:'';
        downloadText(cssSnapshot(source,layer,vars,full),'theme-flip-'+(full?'theme':'overlay')+'.css','text/css;charset=utf-8');
    }
    function parseImport(text){
        if(typeof text!=='string'||text.length>1024*1024)return null;
        let data;try{data=JSON.parse(text);}catch{return null;}
        if(!data||typeof data!=='object')return null;
        if(data.themeFlip!==undefined&&![1,2,3].includes(data.themeFlip))return null;
        if(data.kind==='backup'){
            if(data.themeFlip!==3||!data.settings||typeof data.settings!=='object'||Array.isArray(data.settings)||!Array.isArray(data.presets))return null;
            return {presets:data.presets,settings:sanitizeSettings(data.settings),enabled:data.enabled===true};
        }
        return {presets:Array.isArray(data)?data:Array.isArray(data.presets)?data.presets:[data]};
    }
    function importText(text){
        const parsed=parseImport(text);if(!parsed){notify('error',t('badFile'));return 0;}
        if(parsed.settings&&!window.confirm(t('prRestoreConfirm')))return 0;
        const list=loadPresets(),r=mergeImported(list,parsed.presets);
        if(r.added&&!storePresets(list))return 0;
        if(parsed.settings){
            settings=parsed.settings;enabled=parsed.enabled;
            if(!saveSettings()){notify('error',t('prStorageError'));return r.added;}
            saveEnabled();setupAuto();syncPanel();refresh({animate:true});notify('success',t('prImportBackup'));
        }
        renderPresets();notify(r.added||parsed.settings?'success':'warning',t('prImportReport',r.added,r.duplicates,r.skipped));return r.added;
    }

    // ====== авто-режим ======
    function onSystemChange() { if (settings.auto === 'system') refresh({ animate: true }); }

    function setupAuto() {
        clearTimeout(autoTimer); autoTimer = null;
        if(mq){if(mq.removeEventListener)mq.removeEventListener('change',onSystemChange);else mq.removeListener?.(onSystemChange);mq=null;}
        if (settings.auto === 'time') {
            const tick = () => {
                if (settings.auto !== 'time') return;
                if (autoWant() !== lastWant) refresh({ animate: true });
                const now = new Date();
                autoTimer = setTimeout(tick, 60000 - now.getSeconds() * 1000 - now.getMilliseconds() + 50);
            };
            const now = new Date();
            autoTimer = setTimeout(tick, 60000 - now.getSeconds() * 1000 - now.getMilliseconds() + 50);
        } else if (settings.auto === 'system' && window.matchMedia) {
            mq = window.matchMedia('(prefers-color-scheme: light)');
            if(mq.addEventListener)mq.addEventListener('change',onSystemChange);else mq.addListener?.(onSystemChange);
        }
    }

    // ====== watch source changes, including replacement of the custom-style node ======
    function scheduleFull() {
        clearTimeout(fullTimer);
        fullTimer = setTimeout(() => { fullTimer = null; doApply(); }, 200);
    }

    function watch() {
        let uiTimer=null;
        const checkUi=()=>{if(document.getElementById('theme_flip_settings')&&document.getElementById('theme_flip_button'))return;if(uiTimer)return;uiTimer=setTimeout(()=>{uiTimer=null;addButton();buildPanel();},100);};
        if(document.body)new MutationObserver(checkUi).observe(document.body,{childList:true,subtree:true});
        new MutationObserver(scheduleFull)
            .observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
        let custom = null, observer = null;
        const bindCustom = () => {
            const next = document.getElementById('custom-style');
            if (next === custom) return;
            observer?.disconnect(); observer = null;
            custom = next; customCache = null;
            if (custom) {
                observer = new MutationObserver(() => { customCache = null; scheduleFull(); });
                observer.observe(custom, { childList: true, characterData: true, subtree: true });
            }
            scheduleFull();
        };
        bindCustom();
        new MutationObserver(bindCustom).observe(document.head, { childList: true });
        // Floating CSS Editor forwards input to the native #customCSS textarea.
        document.addEventListener('input',e=>{if(e.target?.id==='customCSS'||e.target?.id==='floating-customCSS'){customCache=null;scheduleFull();}});
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && settings.auto !== 'off' && autoWant() !== lastWant) refresh();
        });
    }

    // ====== старт ======
    let tries = 0;
    const wait = setInterval(() => {
        const a = addButton();
        const b = buildPanel();
        if ((a && b) || ++tries > 60) {
            clearInterval(wait);
            watch();
            setupAuto();
            setTimeout(() => refresh(), 1500);
        }
    }, 500);

    // для отладки из консоли браузера
    window.themeFlip = { __atelier:true, refresh, TUNE, colorMath:{rgbToLch,lchToRgb,contrast,gamutMap}, get settings() { return settings; }, importText, loadPresets, chatStats: () => ({ colored: colored.size, queued: pendingNodes.size }) };
})();
