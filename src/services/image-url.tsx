import noImage from '../assets/no-image-placeholder-6f3882e0.webp';

const getCroppedImageUrl = (url: string) => {
    if (!url) return noImage;
    const index = url.indexOf('media/');
    return url.replace('media/', 'media/crop/600/400/');
};

export default getCroppedImageUrl;
