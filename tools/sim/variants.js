// Named rule variants for the sim: settings (cfg) and/or patches to the rules source ([find, replace], see load.js).
// When an idea proves out, build it into the game behind a Tune toggle and drop the patch.
module.exports = {
  base: {},

  // Magnet before the Dec 18 fix: always fed its own top value, all the way to 10. Deal alone climbed forever.
  oldmagnet: {
    patches: [
      ["mag=st.ench[i]==='magnet'&&t&&t<=hi&&s.length<CAP-1?t:0", "mag=st.ench[i]==='magnet'&&t?t:0"],
      ['Math.min(CAP-s.length-(mag?1:0),', 'Math.min(CAP-s.length,'],
    ],
  },

  noshop: { cfg: { shop: 0 } },
  noitems: { cfg: { items: 0 } },
  // the core puzzle with no extras: no shop, items, goals, bundles, ice or enchantments
  core: { cfg: { shop: 0, items: 0, goals: 0, bund: 0, frz: 0, ench: 0 } },
};
