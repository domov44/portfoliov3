import HomeHero from "../blocks/HomeHero";
import ImageText from "../blocks/ImageText";
import ImageTextParallax from "../blocks/ImageTextParallax";
import WorkGrid from "../blocks/WorkGrid";
import MatterShapes from '../blocks/MatterShapes'
import GalleryHighlight from "../blocks/GalleryHighlight";
import AboutMeHero from "../blocks/AboutMeHero";
import DualTextSection from "../blocks/DualTextSection";
import TextQuadrupleImageSection from "../blocks/TextQuadrupleImageSection";

export default function ComponentAdapter({ data, typename }) {
    switch (typename) {
        case 'BlocksContentSectionImageTexteLayout':
            return (
                <ImageText
                    content={data}
                />
            );
        case 'BlocksContentWorksThumbnailTrackMouseLayout':
            return (
                <HomeHero
                    heading={data.heading}
                    images={data.postType?.nodes?.map(node => ({
                        alt: node.works?.thumbnail?.node?.altText || '',
                        sourceUrl: node.works?.thumbnail?.node?.sourceUrl || ''
                    })) || []}
                    leftUrl={data.leftUrl}
                    rightUrl={data.rightUrl}
                    centerText={data.centerText}
                />
            );
        case 'BlocksContentGalleryHighlightLayout':
            return (
                <GalleryHighlight
                    heading={data.heading}
                    background={data.backgroundImage?.node ? [{
                        alt: data.backgroundImage.node.altText || '',
                        sourceUrl: data.backgroundImage.node.sourceUrl || ''
                    }] : []}
                    gallery={data.galleries?.nodes?.map(gallery => ({
                        id: gallery.id,
                        images: gallery.galleries?.image ? [{
                            alt: gallery.galleries.image.node?.altText || '',
                            sourceUrl: gallery.galleries.image.node?.sourceUrl || ''
                        }] : []
                    })) || []}
                    link={{ title: data.link?.title || '', url: data.link?.url || '', target: data.link?.target || undefined }}
                    text={data.text}
                />
            );
        case 'BlocksContentMatterJsLayout':
            const layers = Array.from(new Map(
                data.skillsLogo?.nodes
                    .flatMap(skill => skill.skillsLayers?.nodes || [])
                    .map(layer => [layer.name, {
                        label: layer.name,
                        background: layer.dataLayer?.background || 'transparent',
                        color: layer.dataLayer?.color || '#000'
                    }])
            ).values());

            return (
                <MatterShapes
                    layers={layers}
                    heading={data.heading}
                    images={
                        data.skillsLogo?.nodes?.map(skill => ({
                            url: skill.skills?.colisionImage?.node?.sourceUrl,
                            label: skill?.title,
                            layer: skill?.skillsLayers?.nodes[0]?.name,
                            background: skill?.skillsLayers?.nodes[0]?.dataLayer?.background,
                            color: skill?.skillsLayers?.nodes[0]?.dataLayer?.color
                        })) || []
                    }
                />
            );

        case 'BlocksContentWorkHighlightLayout':
            return (
                <WorkGrid
                    button={{ title: data.button.title, url: data.button.url, target: data.button.target || undefined }}
                    heading={data.heading}
                    videos={
                        data.works?.nodes?.map(work => ({
                            id: work.id,
                            slug: work.slug,
                            video: work.works?.video
                                ? [{ mediaItemUrl: work.works.video.node?.mediaItemUrl || '' }]
                                : []
                        })) || []
                    }
                />
            );
        case 'BlocksContentClassicHeroLayout':
            return (
                <AboutMeHero
                    leftUrl={data.leftUrl}
                    rightUrl={data.rightUrl}
                    heading={data.heading}
                />
            );
        case 'BlocksContentSectionImageTextParallaxLayout':
            return (
                <ImageTextParallax
                    direction={data.direction}
                    heading={data.heading}
                    button={data.button}
                    backgroundImage={data.backgroundImage.node}
                    image={data.image.node}
                    link={data.link}
                    text={data.text}
                />
            );
        case 'BlocksContentSectionTextTextLayout':
            return (
                <DualTextSection
                    left={data.left}
                    right={data.right}
                />
            );
        case 'BlocksContentSectionHeadingQuadrupleImageLayout':
            return (
                <TextQuadrupleImageSection
                    heading={data.heading}
                    text={data.text}
                    bento={Object.values({
                        topLeftImage: data.topLeftImage,
                        topRightImage: data.topRightImage,
                        bottomLeftImage: data.bottomLeftImage,
                        bottomRightImage: data.bottomRightImage,
                    })}
                />
            );
    }
}
