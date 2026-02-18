import {
    FaWindows,
    FaPlaystation,
    FaXbox,
    FaApple,
    FaLinux,
    FaAndroid,
} from 'react-icons/fa';
import { MdPhoneIphone } from 'react-icons/md';
import { SiNintendo } from 'react-icons/si';
import { BsGlobe } from 'react-icons/bs';
import { Platform } from '../hooks/useGames';
import { HStack, Icon } from '@chakra-ui/react';
import { IconType } from 'react-icons';

interface Props {
    platforms: Platform[];
}

const PlatformIconList = ({ platforms }: Props) => {
    const iconMap: { [key: string]: IconType } = {
        pc: FaWindows,
        playstation: FaPlaystation,
        playstation2: FaPlaystation,
        playstation3: FaPlaystation,
        playstation4: FaPlaystation,
        playstation5: FaPlaystation,
        xbox: FaXbox,
        xbox_series_x: FaXbox,
        nintendo: SiNintendo,
        mac: FaApple,
        linux: FaLinux,
        ios: MdPhoneIphone,
        web: BsGlobe,
        android: FaAndroid,
    };
    return (
        <HStack margin={1}>
            {platforms.map((platform) => (
                <Icon
                    as={iconMap[platform.slug.replaceAll('-', '_')]}
                    color={'gray.500'}
                />
            ))}
        </HStack>
    );
};

export default PlatformIconList;
