// 지도와 목록에서 같은 부스 번호의 삽화를 공유한다.
const drawings = [
'',
'<path fill="white" d="M25 47Q20 41 26 29T27 14C22 1 41 1 36 14Q33 19 38 29T39 47Z"/><path d="M27 19H36M26 24H36" stroke="#ff717f" stroke-width="4"/><circle cx="17" cy="35" r="14" fill="#9c89ff"/><path d="M12 29h1m4-3h1m-1 7h1" stroke-width="3"/>',
'<path fill="#95cfff" d="M5 14H38V37H5Z"/><path stroke-dasharray="3 5" d="M7 18H38M7 33H38"/><path fill="white" d="M18 21V29L25 25Z"/><path fill="#ffd487" d="M37 31Q52 27 45 39L38 41M21 29H41Q42 48 31 48T21 29Z"/>',
'<rect x="5" y="9" width="42" height="34" rx="4" fill="#ffc66f"/><path fill="#bfeaff" d="M10 14H42V38H10Z"/><circle cx="33" cy="21" r="4" fill="#ffcf67"/><path fill="#7fdfbd" d="M10 33L19 22L31 33L36 28L42 34V38H10Z"/>',
'<circle cx="21" cy="23" r="17" fill="#ff9297"/><circle cx="21" cy="23" r="11" fill="white"/><circle cx="21" cy="23" r="5" fill="#ff9297"/><path d="M21 23L41 3M28 28H49L39 40V47M34 47H44" fill="#ffd773"/><circle cx="44" cy="26" r="4" fill="#94e0b6"/>',
'<path fill="#fff0c9" d="M37 27C56 22 48 42 37 39M6 23H41Q41 44 24 44T6 23Z"/><path d="M5 45H43M18 33H28"/><path fill="#ff9fb3" d="M24 14Q6 -2 9 15T24 14Q41 -3 39 13T24 14Z"/><circle cx="24" cy="14" r="4" fill="#ffcc85"/>',
'<path d="M6 45V27Q15 -3 26 27T47 23M6 34Q15 4 26 34T47 30M15 19V45M23 28V45M41 39V45" fill="none"/><path fill="#ff949a" d="M23 14L38 6L43 16L28 24Z"/><circle cx="33" cy="25" r="3" fill="#ffe496"/><circle cx="43" cy="20" r="3" fill="#ffe496"/>',
'<path fill="#dbcaff" d="M6 44V23C6 0 41 -1 41 23Q41 34 48 38Q46 48 36 41Q30 51 23 42Q14 51 6 44Z"/><path d="M17 21V25M30 21V25" stroke-width="4"/><path d="M19 31Q23 39 28 31" fill="white"/>',
'<path d="M24 35L13 17M26 35L37 16M25 31L25 13"/><path fill="#ff92ba" d="M24 19C0 9 21 -2 24 8C33 -1 44 10 24 19Z"/><circle cx="12" cy="18" r="6" fill="#fc8"/><circle cx="39" cy="17" r="6" fill="#ffbcda"/><path fill="#fff4d7" d="M6 24H46V46H6ZM6 24L26 39L46 24"/>',
'<path fill="#ffdb9c" d="M6 12H33L29 45H10Z"/><path d="M4 12H35M8 27H30M21 21L25 5H35"/><path fill="#fff6e0" d="M25 38C25 26 36 10 44 27Q54 48 36 48Q25 48 25 38Z"/><circle cx="36" cy="37" r="5" fill="#ffc543"/>',
'<path fill="#92bcfd" d="M5 33L14 23H39L47 33V45H5ZM5 33H47"/><path d="M19 29V14" stroke-width="5"/><circle cx="19" cy="12" r="8" fill="#ff8393"/><ellipse cx="34" cy="28" rx="5" ry="3" fill="#ffda72"/><path d="M11 39H19"/>',
'<path fill="#afb1ff" stroke-linejoin="miter" d="M5 46V14H11V20H17V14H21V6H31V14H35V20H41V14H47V46Z"/><path fill="#344777" d="M18 46V35H22V31H30V35H34V46M11 25H15V29H11ZM37 25H41V29H37Z"/><path d="M24 18H28V23H24Z" fill="#ffd55f"/>',
'<path fill="#96adfb" d="M23 19L5 42L12 48L36 29Z"/><circle cx="33" cy="18" r="13" fill="#ff9abd"/><path d="M22 10L41 29M14 40L18 36M4 22H12M8 18V26M34 40H44M39 35V45"/>',
'<g fill="#ffc678"><ellipse cx="9" cy="24" rx="5" ry="7" transform="rotate(-24 9 24)"/><ellipse cx="20" cy="13" rx="5" ry="8"/><ellipse cx="33" cy="14" rx="5" ry="8"/><ellipse cx="43" cy="25" rx="5" ry="7" transform="rotate(22 43 25)"/><path d="M26 25C18 25 1 45 17 46Q26 42 35 46C51 45 34 25 26 25Z"/></g>',
'<path fill="#a09afa" d="M6 15H46V46H6Z"/><rect x="3" y="10" width="46" height="10" rx="3" fill="#ffcd74"/><path d="M20 29C21 22 33 22 32 29Q32 32 26 34V35M26 40h.1" stroke="white" stroke-width="3.6"/><path fill="#ff9ca6" d="M26 10C3 7 20 -3 26 10C31 -3 50 7 26 10Z"/>',
'<circle cx="26" cy="22" r="17" fill="#c1acff"/><path fill="#ffc965" d="M13 37H39L44 46H8Z"/><path fill="white" d="M24 10Q25 20 35 21Q25 22 24 32Q23 22 13 21Q23 20 24 10ZM41 4V12M37 8H45"/>',
'<path fill="#ffe17d" d="M6 28Q11 33 17 29C14 6 46 6 42 31L48 36L40 39Q37 47 23 47T6 28Z"/><path fill="white" d="M16 22C3 20 9 5 18 10Q24 -2 33 8C46 3 50 20 40 21V25H16Z"/><path d="M34 31h.5" stroke-width="4"/>',
'<path fill="#ffdf99" d="M24 5C-3 5 -2 46 24 46Q34 46 29 36C25 27 50 35 46 20Q41 5 24 5Z"/><circle cx="14" cy="22" r="4" fill="#ff7984"/><circle cx="24" cy="14" r="4" fill="#90c2ff"/><circle cx="35" cy="19" r="4" fill="#91ebca"/><path d="M35 44L48 9" stroke-width="4"/>',
'<path fill="#d4ecff" d="M4 10Q15 5 26 13Q36 5 48 10V42Q36 37 26 45Q15 37 4 42ZM26 13V45"/><path fill="#ff8aa8" d="M33 10V30L38 25L43 30V8Z"/><path d="M10 19L20 21M10 26L20 28"/>',
'<path fill="#97e2d9" d="M4 16H14L17 10H31L35 16H48V43H4Z"/><circle cx="25" cy="29" r="10" fill="white"/><path fill="#ffda63" d="M40 2L43 9L50 10L45 15L46 22L40 18L34 22L35 15L30 10L37 9Z"/>',
'<path fill="#ffacbf" d="M9 17H43L47 46H5Z"/><path d="M18 22V13A8 8 0 0 1 34 13V22M21 32L24 35L31 28"/>',
'<circle cx="13" cy="16" r="9" fill="white"/><circle cx="35" cy="20" r="12" fill="#ff8490"/><circle cx="20" cy="36" r="13" fill="#8dafff"/><path d="M13 37Q13 31 19 30M30 20Q30 15 36 15" stroke="white" stroke-width="3"/>',
'<path d="M25 26Q24 44 36 48" stroke-width="3"/><path fill="#70dfad" d="M25 24C-3 1 28 0 25 9C32 -1 47 8 28 24C53 4 55 32 43 26C53 40 35 43 27 28C44 50 19 51 24 42C11 53 6 36 22 27C-1 46 -1 19 8 24C-1 13 13 7 25 24Z"/>',
'<g transform="rotate(10 26 26)"><path fill="white" d="M7 4H45V48H7Z"/><path fill="#98ceff" d="M12 9H40V36H12Z"/><circle cx="32" cy="16" r="4" fill="#ffdc8b"/><path fill="#77d7ac" d="M12 29L21 20L31 30L36 26L40 31V36H12Z"/></g>',
'<circle cx="26" cy="11" r="8" fill="#ffda80"/><path d="M26 16V25" stroke-width="4"/><path fill="#ff8ead" d="M26 47C-16 23 18 12 26 26C37 11 65 25 26 47Z"/><path d="M15 30L18 27" stroke="white"/>',
'<path fill="#ff8586" d="M9 21H43L39 47H13Z"/><path d="M17 23L19 44M26 23V44M35 23L33 44" stroke="white" stroke-width="5"/><path fill="#ffe192" d="M9 23Q-1 12 11 12Q10 3 20 8Q28 -2 34 8Q45 6 43 14Q53 15 44 23Z"/>',
'<g transform="rotate(35 26 26)"><rect x="22" y="16" width="8" height="34" rx="4" fill="#ffcf77"/><rect x="9" y="9" width="34" height="17" rx="3" fill="#ff8d95"/><path d="M16 10V25M36 10V25"/></g><path d="M6 8L11 13M4 19H9M41 41H49M45 37V45"/>',
'<rect x="7" y="6" width="31" height="40" rx="4" fill="#aee8da"/><path d="M14 6V46M19 15H31M19 21H28M19 27H24"/><path fill="#ffcf75" d="M25 33L42 10Q46 5 50 13L32 37L23 41Z"/><path fill="#ff9fb3" d="M39 14L42 10Q46 5 50 13L46 18Z"/><path fill="white" d="M25 33L32 37L23 41Z"/>'
];
/** @param {number} id */
function art(id) {
  return '<svg class="art" aria-hidden="true" viewBox="0 0 52 52" stroke="#35477b" stroke-width="2.2">' + drawings[id] + '</svg>';
}
/** 인쇄 리플릿의 가장자리처럼 나무와 산책로를 도면 바깥에만 배치한다. */
const park = `<svg class="park" viewBox="0 0 640 74" aria-hidden="true">
 <defs>
  <g id="tree" stroke="#599b99" stroke-width="1.7">
   <ellipse cx="0" cy="1" rx="18" ry="5" fill="#c7e6e4" stroke="none"/>
   <path d="M0 -14C-30 -10 -12 -58 0 -58S30 -10 0 -14Z" fill="#98e3c0"/>
   <path d="M0 -1V-38M0 -21L8 -30M0 -28L-6 -34"/>
  </g>
  <g id="bench" stroke="#b68467" fill="#ffd38e" stroke-width="1.5">
   <path d="M4 0V-25M40 0V-25M0 -9H44V-5H0ZM0 -22H44V-14H0Z"/>
  </g>
  <path id="grass" d="M0 0L-4 -5M4 0L7 -6" stroke="#77bcb0" stroke-width="2.4"/>
 </defs>
 <path d="M-8 60Q80 24 176 52T370 51T650 48" stroke="#b3c4e2" stroke-dasharray="5 7" stroke-width="2"/>
 <use href="#tree" transform="translate(45 57)"/><use href="#tree" transform="translate(70 58)scale(.68)"/>
 <use href="#bench" transform="translate(106 42)"/><use href="#grass" x="175" y="34"/><use href="#grass" x="22" y="68"/>
 <use href="#tree" transform="translate(590 53)scale(.85)"/><use href="#tree" transform="translate(554 52)scale(.62)"/>
 <use href="#bench" x="463" y="44"/><use href="#grass" x="619" y="58"/><use href="#grass" x="512" y="65"/>
 <use href="#grass" x="256" y="39"/><use href="#grass" x="402" y="51"/>
</svg>`;
const cabins=['#fb94ac','#ffcf75','#98ebe2','#b9aaff'];
document.getElementById('sky').innerHTML=`
<svg viewBox="0 0 265 182" aria-hidden="true">
 <defs>
  <path id="cloud" d="M0 0C-24 0 -19 -23 1 -20C4 -51 46 -52 52 -24C64 -31 79 -24 80 -15C100 -18 102 0 86 0Z" fill="#fff" opacity=".8"/>
  <g id="flags" stroke="#6379b7" stroke-width="1.2">
    <path d="M-5 0Q103 72 245 0"/>
    <path d="M10 9L16 35L31 19" fill="#ffafba"/><path d="M42 23L53 46L65 29" fill="#ffe096"/>
    <path d="M77 32L89 54L101 35" fill="#a4a7f1"/><path d="M114 35L127 56L138 33" fill="#fff"/>
    <path d="M151 32L168 49L175 26" fill="#ffafba"/><path d="M188 22L206 36L210 14" fill="#87dec9"/>
  </g>
  <g id="shine" fill="#fff" stroke="#fff" stroke-width="2">
    <path d="M0 -9Q1 -1 7 0Q1 1 0 9Q-1 1 -7 0Q-1 -1 0 -9"/>
  </g>
 </defs>
 <use href="#cloud" x="0" y="143"/><use href="#cloud" transform="translate(153 87) scale(.58)"/>
 <use href="#shine" x="189" y="112"/><use href="#shine" x="37" y="59"/>
 <g transform="translate(110 105)" stroke="#5269ad" stroke-width="2">
  <circle r="53" fill="#eaf8ff" fill-opacity=".52"/><circle r="46" stroke-width="1.3"/>
  ${Array.from({length:10},(_,i)=>`<g transform="rotate(${i*36})"><path d="M0 0V-54" stroke-width="1.4"/><g transform="translate(0 -53) rotate(${-36*i})"><rect x="-9" y="-3" rx="5" width="18" height="16" fill="${cabins[i%4]}"/><path d="M-6 2H6" stroke="white" stroke-width="4"/></g></g>`).join('')}
  <path d="M-27 72L0 -4L27 72H18L0 16L-18 72Z" fill="#fff4ce"/><circle r="11" fill="#ff96b2"/><circle r="4" fill="white"/>
 </g>
 <use href="#cloud" transform="translate(-10 188) scale(1.5)"/><use href="#cloud" transform="translate(131 184) scale(.9)"/>
 <use href="#flags" transform="translate(-22 -14) scale(.95)"/>
</svg>
<svg viewBox="0 0 265 182" aria-hidden="true">
 <use href="#cloud" transform="translate(142 114) scale(1.2)"/><use href="#shine" x="76" y="56"/><use href="#shine" x="209" y="124"/>
 <g stroke="#586cb0" stroke-width="2" transform="translate(72 68)">
   <path d="M0 21Q12 48 0 71M18 12Q19 33 5 51"/>
   <ellipse cx="18" cy="-5" rx="14" ry="19" transform="rotate(15 18 -5)" fill="#ffce75"/>
   <ellipse rx="15" ry="20" fill="#ff98b6" transform="rotate(-18)"/>
   <path d="M-8 -8L-7 -11M15 -15L19 -18" stroke="white" stroke-width="4"/>
 </g>
 <g stroke="#5369a6" stroke-width="2" transform="translate(141 76)">
   <path d="M0 1V-29L25 -20L0 -11" fill="#ff938e"/>
   <path d="M-54 44H54V102H-54Z" fill="#fff8d9"/>
   <path d="M-48 48V102H-33V48H-20V102H-8V48H8V102H20V48H33V102H48V48" fill="#ff94a7" stroke="none"/>
   <path d="M0 1Q-18 30 -65 44H65Q18 30 0 1Z" fill="#fff5dd"/>
   <path d="M-65 44Q-18 30 0 1Q-9 28 -39 44ZM-14 44L0 1L14 44ZM39 44Q9 28 0 1Q18 30 65 44Z" fill="#ff879e"/>
   <path d="M-65 44H65${'q-13 24 -26 0'.repeat(5)}Z" fill="#ffd784"/>
   <path d="M-24 102Q0 86 0 57Q0 86 24 102Z" fill="#6776bf"/>
 </g>
 <use href="#cloud" transform="translate(185 186) scale(1.5)"/><use href="#cloud" transform="translate(23 184) scale(.8)"/>
 <use href="#flags" transform="translate(281 -12) scale(-.95 .95)"/>
</svg>`;
