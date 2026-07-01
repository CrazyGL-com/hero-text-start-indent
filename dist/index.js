import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function TextStartIndentHero(props) {
    const { kicker = 'Field notes — Issue 03', body = '', indentSize = 3, dropCap = true, dropCapSize = 4, textColor = '#e8e9ec', kickerColor = '#9aa1ad', dropCapColor = '#ffffff', fontSize = 28, headingFontFamily = 'Playfair Display', headingFontWeight = '500', lineHeight = 1.55, transparentBackground = false, bgColor = '#0d1018', } = props;
    const weight = W[String(headingFontWeight)] ?? '500';
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const text = String(body || '').trim();
    const first = text.charAt(0) || ' ';
    const rest = text.slice(1);
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", Georgia, serif` : 'Georgia, serif';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsxs("div", { className: "crazygl-tsi-wrap", style: { fontFamily: ff }, children: [String(kicker).trim() ? _jsx("div", { className: "crazygl-tsi-kicker", style: { color: kickerColor }, children: kicker }) : null, _jsxs("p", { className: "crazygl-tsi-body", style: { color: textColor, fontSize: `${Math.max(12, fontSize)}px`, lineHeight, fontWeight: weight, textIndent: dropCap ? '0' : `${indentSize}em` }, children: [dropCap ? (_jsx("span", { className: "crazygl-tsi-dropcap", style: { color: dropCapColor, fontFamily: ff, fontSize: `${dropCapSize}em`, fontWeight: 700 }, children: first })) : null, dropCap ? rest : text] })] }) })] }));
}
export default function TextStartIndent(props) { return _jsx(CrazyGLWrapper, { hero: TextStartIndentHero, metadata: metadata, ...props }); }
export { metadata };
