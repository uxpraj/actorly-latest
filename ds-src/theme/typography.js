const typographyTokens = {
  fontFamily: {
    base:               ['DMSans_400Regular'],
    'base-medium':      ['DMSans_500Medium'],
    'base-semibold':    ['DMSans_600SemiBold'],
    'base-bold':        ['DMSans_700Bold'],
    heading:            ['PlusJakartaSans_400Regular'],
    'heading-medium':   ['PlusJakartaSans_500Medium'],
    'heading-semibold': ['PlusJakartaSans_600SemiBold'],
    'heading-bold':     ['PlusJakartaSans_700Bold'],
    logo:               ['Caveat_700Bold'],
    rupee:              ['Inter_400Regular'],
    'rupee-medium':     ['Inter_500Medium'],
    'rupee-semibold':   ['Inter_600SemiBold'],
    'rupee-bold':       ['Inter_700Bold'],
  },
  fontSize: {
    // --- Scale (small → large) ---
    caption:  ['10px', { lineHeight: '14px' }],
    label:    ['12px', { lineHeight: '16px' }],
    body:     ['14px', { lineHeight: '20px' }],
    title:    ['16px', { lineHeight: '24px' }],
    display:  ['18px', { lineHeight: '28px' }],
    headline: ['24px', { lineHeight: '32px' }],  // page-level headings
    hero:     ['30px', { lineHeight: '38px' }],  // splash / marketing text
  },
};

module.exports = { typographyTokens };
