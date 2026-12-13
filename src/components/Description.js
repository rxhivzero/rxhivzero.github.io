import React from 'react';
import Styles from '@src/ReactCV.module.scss';

// "標籤：內容" or "Label: content" → bold label; English needs ": " so URLs are not split.
const LABEL_RE = /^([^：:]{1,40}?)(：|: )(.+)$/;

// Markdown-style links inside description text: [text](https://url)
const LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

// A line starting with "## " starts a new group of bullets under that heading.
const GROUP_RE = /^##\s*(.*)$/;

export const linkify = (text) => {
    const parts = [];
    let lastIndex = 0;
    for (const match of text.matchAll(LINK_RE)) {
        if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
        parts.push(
            <a key={match.index} href={match[2]} target="_blank" rel="noreferrer">
                {match[1]}
            </a>,
        );
        lastIndex = match.index + match[0].length;
    }
    if (lastIndex < text.length) parts.push(text.slice(lastIndex));
    return parts;
};

const renderLine = (line) => {
    const match = line.match(LABEL_RE);
    if (!match) return linkify(line);
    return (
        <>
            <strong>{match[1]}</strong>
            {match[2]}
            {linkify(match[3])}
        </>
    );
};

// Split bullet lines into groups; lines before the first "## " form an untitled group.
const groupLines = (lines) => {
    const groups = [{ heading: null, items: [] }];
    for (const line of lines) {
        const match = line.match(GROUP_RE);
        if (match) groups.push({ heading: match[1] || null, items: [] });
        else groups[groups.length - 1].items.push(line);
    }
    return groups.filter((group) => group.items.length > 0);
};

// First line is the summary, the remaining lines become a bullet list.
const Description = ({ text }) => {
    if (!text) return null;
    const lines = String(text)
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
    if (lines.length <= 1) {
        return <p className={Styles.descriptionSummary}>{linkify(lines[0])}</p>;
    }
    // Only treat the first line as a summary when the bullets below it are labelled or grouped,
    // and the first line is not itself a labelled bullet (e.g. a skills list).
    const hasLabels = lines.slice(1).some((line) => LABEL_RE.test(line) || GROUP_RE.test(line));
    const hasSummary = hasLabels && !LABEL_RE.test(lines[0]);
    const [summary, ...highlights] = hasSummary ? lines : [null, ...lines];
    return (
        <div className={Styles.description}>
            {summary && <p className={Styles.descriptionSummary}>{linkify(summary)}</p>}
            {groupLines(highlights).map((group, groupIndex) => (
                <React.Fragment key={groupIndex}>
                    {group.heading && (
                        <p className={Styles.descriptionGroupHeading}>{group.heading}</p>
                    )}
                    <ul className={Styles.descriptionList}>
                        {group.items.map((line, index) => (
                            <li key={index}>{renderLine(line)}</li>
                        ))}
                    </ul>
                </React.Fragment>
            ))}
        </div>
    );
};

export default Description;
