import React from 'react';
import mergeClassNames from 'classnames';
import BulmaCSS from '@src/bulma.module.scss';
import Styles from '@src/ReactCV.module.scss';
import Section from './Section';
import { getFixedUrl } from '../utils';
import { PureTagList } from './TagsList';
import Description from './Description';

export default class CommonList extends React.Component {
    render() {
        const { title, description, icon, items, xtraClassName, companyFirst } = this.props;

        return (
            <Section xtraClassName={xtraClassName} title={title} content={description} icon={icon}>
                <div
                    className={mergeClassNames(
                        BulmaCSS.container,
                        BulmaCSS['is-medium'],
                        Styles.commonListContainer,
                    )}
                >
                    {items.map((item, index) => {
                        const {
                            authority,
                            authorityWebSite,
                            authorityMeta,
                            rightSide,
                            title,
                            description,
                            descriptionTags,
                            screenshots,
                        } = item;

                        const authorityNode = authorityWebSite ? (
                            <a
                                rel="noreferrer"
                                href={getFixedUrl(authorityWebSite)}
                                target="_blank"
                            >
                                {authority}
                            </a>
                        ) : (
                            authority
                        );
                        // Experiences show the company as the heading and the job title below it.
                        const heading = companyFirst ? authorityNode : title;
                        const subheading = companyFirst ? title : authorityNode;

                        // Items without a heading row (e.g. awards) are rendered as a compact one-line list.
                        const compact = !heading && !rightSide;

                        return (
                            <div
                                key={index}
                                className={mergeClassNames(
                                    BulmaCSS.content,
                                    Styles.printItem,
                                    Styles.listItem,
                                    compact && Styles.compactItem,
                                    !compact && !description && Styles.shortItem,
                                )}
                            >
                                <div className={description ? Styles.itemHeader : undefined}>
                                    {!compact && (
                                        <div
                                            className={mergeClassNames(
                                                BulmaCSS.level,
                                                BulmaCSS['is-marginless'],
                                                BulmaCSS['is-paddingless'],
                                            )}
                                        >
                                            <h5
                                                className={mergeClassNames(
                                                    BulmaCSS.title,
                                                    BulmaCSS['is-marginless'],
                                                    BulmaCSS['level-left'],
                                                    BulmaCSS['is-size-5'],
                                                )}
                                            >
                                                {heading}
                                            </h5>
                                            <span
                                                className={mergeClassNames(BulmaCSS['level-right'])}
                                            >
                                                {rightSide}
                                            </span>
                                        </div>
                                    )}
                                    <h6
                                        className={mergeClassNames(
                                            BulmaCSS.subtitle,
                                            Styles.companyTitle,
                                            BulmaCSS['is-size-6'],
                                        )}
                                    >
                                        {subheading}
                                    </h6>
                                    {authorityMeta ? (
                                        <span
                                            className={mergeClassNames(Styles.companyMeta)}
                                        >{`(${authorityMeta})`}</span>
                                    ) : null}
                                    {descriptionTags && (
                                        <div className={Styles.descriptionTags}>
                                            <PureTagList
                                                tags={descriptionTags}
                                                tagClass="is-info"
                                                size="normal"
                                            />
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <Description text={description} />
                                    {screenshots && screenshots.length ? (
                                        <div className={Styles.screenshots}>
                                            {screenshots.map(({ src, title: shotTitle, url }) => (
                                                <a
                                                    key={src}
                                                    className={Styles.screenshot}
                                                    href={getFixedUrl(url)}
                                                    rel="noreferrer"
                                                    target="_blank"
                                                >
                                                    <img
                                                        src={`${process.env.PUBLIC_URL}/${src}`}
                                                        alt={shotTitle}
                                                        width="640"
                                                        height="360"
                                                        loading="lazy"
                                                    />
                                                    <span className={Styles.screenshotCaption}>
                                                        {shotTitle}
                                                    </span>
                                                </a>
                                            ))}
                                        </div>
                                    ) : null}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Section>
        );
    }
}
