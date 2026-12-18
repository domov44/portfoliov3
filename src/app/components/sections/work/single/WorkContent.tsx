import MainContent from '../../../../layouts/MainContent';
import SingleHero from './SingleHero';
import SingleVideoSection from './SingleVideoSection';
import MatterShapes from '../../../blocks/MatterShapes';
import SingleMainSection from './SingleMainSection';
import SingleDoubleSection from './SingleDoubleSection';
import SingleDescription from './SingleDescription';

export default function WorkContent({ work }) {
  const layers = Array.from(
    new Map(
      work?.works?.skillsSection[0].skills.nodes
        .flatMap((skill) => skill.skillsLayers?.nodes || [])
        .map((layer) => [
          layer.name,
          {
            label: layer.name,
            background: layer.dataLayer?.background || 'transparent',
            color: layer.dataLayer?.color || '#000',
          },
        ])
    ).values()
  );

  return (
    <MainContent>
      <SingleHero
        category={work.workCategories.nodes[0].name}
        title={work.title}
        href={work.works.projectLink.url}
        hrefTarget={work.works.projectLink.target}
        github={work.works.github_link && work.works.github_link.url}
        githubTarget={work.works.github_link?.target}
        context={work.works.context}
        role={work.works.role}
        date={work.works.date}
      />
      {work.works.video?.node?.mediaItemUrl && (
        <SingleVideoSection video={work.works.video.node.mediaItemUrl} />
      )}
      <SingleDescription description={work.works.description} />
      <MatterShapes
        layers={layers}
        heading={work.works.skillsSection[0].heading}
        images={
          work.works?.skillsSection[0].skills.nodes.map((skill) => ({
            url: skill.skills?.colisionImage?.node?.sourceUrl,
            label: skill?.title,
            layer: skill?.skillsLayers?.nodes[0]?.name,
            background: skill?.skillsLayers?.nodes[0]?.dataLayer?.background,
            color: skill?.skillsLayers?.nodes[0]?.dataLayer?.color,
          })) || []
        }
      />
      {work.works.gallery &&
        work.works.gallery.map((row, index) => {
          switch (row.__typename) {
            case 'WorksGalleryOneLayout':
              return <SingleMainSection key={index} image={row.oneByOne.node} />;
            case 'WorksGalleryTwoLayout':
              return (
                <SingleDoubleSection
                  key={index}
                  left_image={row.left.node}
                  right_image={row.right.node}
                />
              );
            default:
              return null;
          }
        })}
    </MainContent>
  );
}