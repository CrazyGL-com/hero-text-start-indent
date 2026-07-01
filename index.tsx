import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroReady, type HeroComponentProps } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';

const W: Record<string, string> = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };

function TextStartIndentHero(props: HeroComponentProps & Record<string, any>) {
	const { kicker = 'Field notes — Issue 03', body = '',
		indentSize = 3, dropCap = true, dropCapSize = 4,
		textColor = '#e8e9ec', kickerColor = '#9aa1ad', dropCapColor = '#ffffff',
		fontSize = 28, headingFontFamily = 'Playfair Display', headingFontWeight = '500', lineHeight = 1.55,
		transparentBackground = false, bgColor = '#0d1018',
	} = props;
	const weight = W[String(headingFontWeight)] ?? '500';

	useHeroReady(props);

	React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit') return; try { loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] }); } catch { /* */ } }, [headingFontFamily]);

	const text = String(body || '').trim();
	const first = text.charAt(0) || ' ';
	const rest = text.slice(1);

	const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", Georgia, serif` : 'Georgia, serif';

	return (
		<>
			<crazygl-stage style={{ background: transparentBackground ? 'transparent' : bgColor }} />
			<crazygl-content>
				<div className="crazygl-tsi-wrap" style={{ fontFamily: ff }}>
					{String(kicker).trim() ? <div className="crazygl-tsi-kicker" style={{ color: kickerColor }}>{kicker}</div> : null}
					<p className="crazygl-tsi-body" style={{ color: textColor, fontSize: `${Math.max(12, fontSize)}px`, lineHeight, fontWeight: weight, textIndent: dropCap ? '0' : `${indentSize}em` }}>
						{dropCap ? (
							<span className="crazygl-tsi-dropcap" style={{ color: dropCapColor, fontFamily: ff, fontSize: `${dropCapSize}em`, fontWeight: 700 }}>{first}</span>
						) : null}
						{dropCap ? rest : text}
					</p>
				</div>
			</crazygl-content>
		</>
	);
}

export default function TextStartIndent(props: any) { return <CrazyGLWrapper hero={TextStartIndentHero} metadata={metadata as any} {...props} />; }
export { metadata };
