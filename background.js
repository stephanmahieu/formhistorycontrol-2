/*
 * Service worker for Chrome Manifest V3 compatibility
 * Imports all background scripts
 */

importScripts(
    'common/browser-polyfill.min.js',
    'common/DbConst.js',
    'common/CleanupConst.js',
    'common/WindowUtil.js',
    'common/OptionsUtil.js',
    'common/DateUtil.js',
    'common/MiscUtil.js',
    'background/receiveFormData.js',
    'background/contextmenu.js',
    'background/applicationIcon.js'
);
