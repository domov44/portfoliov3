import ComponentAdapter from './ComponentAdapter';
import MainContent from '../../layouts/MainContent';

export default function PageBlocks({ blocks }) {
  return (
    <MainContent>
      {(blocks || []).map((block, index) => (
        <ComponentAdapter
          key={`${block.__typename}-${index}`}
          typename={block.__typename}
          data={block}
        />
      ))}
    </MainContent>
  );
}