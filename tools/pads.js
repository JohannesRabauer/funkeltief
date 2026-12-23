// Two pretend controllers for testing without hardware. Open the game with ?debug, then: await import('/tools/pads.js')
//   PADS[0].axes = [x, y, aimX, aimY];  await tap(1, 0)   // controller 2 presses A
window.PADS = [0, 1].map((i) => ({ index: i, connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) }));
navigator.getGamepads = () => window.PADS;
window.sl = (ms) => new Promise((r) => setTimeout(r, ms));
window.press = (i, b, on) => { window.PADS[i].buttons[b] = { pressed: on, value: on ? 1 : 0 }; };
window.tap = async (i, ...bs) => { for (const b of bs) { window.press(i, b, true); await window.sl(80); window.press(i, b, false); await window.sl(80); } };
