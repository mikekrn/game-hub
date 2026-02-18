const getCroppedImageUrl = (url: string) => {
    const index = url.indexOf('media/');
    return url.replace('media/', 'media/crop/600/400/');
};

export default getCroppedImageUrl;
