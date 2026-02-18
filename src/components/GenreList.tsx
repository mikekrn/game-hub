import { VStack } from '@chakra-ui/react';
import useGenres from '../hooks/useGenres';

const GenreList = () => {
    const { data } = useGenres();
    return (
        <VStack justifyContent={'left'}>
            {data.map((genre) => (
                <li key={genre.id}>{genre.name}</li>
            ))}
        </VStack>
    );
};

export default GenreList;
