import { Platform } from 'react-native';

const androidFonts = {
    PlusJakartaSansBold: 'PlusJakartaSans-Bold',
    PlusJakartaSansBoldItalic: 'PlusJakartaSans-BoldItalic',
    RubikWetPaint:'RubikWetPaint-Regular',
};
const iosFonts = {
    PlusJakartaSansBold: 'PlusJakartaSans-Bold',
    PlusJakartaSansBoldItalic: 'PlusJakartaSans-BoldItalic',
};

const fonts = Platform.OS === 'ios' ? iosFonts : androidFonts;

export { fonts };
