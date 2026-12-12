import React, { memo } from 'react';
import PropTypes from 'prop-types';
import Styles from 'ReactCV.module.scss';
import Profile from '@src/components/Profile';
import Section from '@src/components/Section';
import ExperiencesList from '@src/components/ExperiencesList';
import ProjectsList from '@src/components/ProjectsList';
import TagsList from '@src/components/TagsList';
import CommonList from '@src/components/CommonList';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload } from '@fortawesome/free-solid-svg-icons';

const LANGUAGES = [
    { code: 'zh-TW', label: '中文' },
    { code: 'en', label: 'EN' },
];

// The QR code always points at the published site, also in the PDF and on localhost.
const ONLINE_CV_URL = 'https://rxhivzero.github.io/online-react-cv/';

const componentMap = {
    'experiences-list': ExperiencesList,
    text: Section,
    'projects-list': ProjectsList,
    'tag-list': TagsList,
    'common-list': CommonList,
};

const ReactCV = ({ t, i18n, personalData, sections }) => {
    // PDF 由 scripts/build-pdf.js 於 build 時產生在 docs/ 下
    const pdfLang = i18n.language === 'zh-TW' ? 'zh-TW' : 'en';
    const pdfName = `Kai_Shih_Resume_${pdfLang}.pdf`;

    const handleLanguageChange = (newLang) => {
        if (newLang === pdfLang) return;
        i18n.changeLanguage(newLang);

        const urlParams = new URLSearchParams(window.location.search);
        urlParams.set('hl', newLang);
        window.history.replaceState({}, '', `${window.location.pathname}?${urlParams.toString()}`);
    };

    return (
        <section className={Styles.appContainer}>
            <div className={Styles.toolBar}>
                <a
                    className={Styles.download}
                    href={`${process.env.PUBLIC_URL}/${pdfName}`}
                    download={pdfName}
                >
                    <FontAwesomeIcon icon={faDownload} className={Styles.downloadIcon} />
                    <div className={Styles.downloadText}>{t('download')}</div>
                </a>
                <div className={Styles.language} role="group" aria-label="Language">
                    {LANGUAGES.map(({ code, label }) => (
                        <button
                            key={code}
                            type="button"
                            className={pdfLang === code ? Styles.languageActive : undefined}
                            aria-pressed={pdfLang === code}
                            onClick={() => handleLanguageChange(code)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>
            <div className={Styles.cvContainer}>
                <Profile
                    {...personalData}
                    qrUrl={`${ONLINE_CV_URL}?hl=${pdfLang}`}
                    qrLabel={t('scanQr')}
                />
                {sections.map((sectionDetails, index) => {
                    const { type } = sectionDetails;
                    const Comp = componentMap[type] || Section;
                    return <Comp key={`section-${index}`} {...sectionDetails} />;
                })}
            </div>
        </section>
    );
};

ReactCV.propTypes = {
    t: PropTypes.func.isRequired,
    i18n: PropTypes.shape({
        language: PropTypes.string.isRequired,
        changeLanguage: PropTypes.func.isRequired,
    }).isRequired,
    personalData: PropTypes.object.isRequired,
    sections: PropTypes.arrayOf(
        PropTypes.shape({
            type: PropTypes.string.isRequired,
        }),
    ).isRequired,
};

export default memo(ReactCV);
