import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  App,
  Block,
  BlockTitle,
  Button,
  Glass,
  List,
  ListInput,
  ListItem,
  Navbar,
  Notification,
  Page,
  Segmented,
  SegmentedButton,
} from 'konsta/react';
import { l_ } from './Localization';
import { culturalDocuments } from './cultural';
import './styles.css';

const languages = [
  ['en', '🇬🇧'],
  ['zh', '🇨🇳'],
  ['ar', '🇦🇪'],
  ['es', '🇪🇸'],
  ['ru', '🇷🇺'],
  ['fr', '🇫🇷'],
];

const patentDocuments = [
  {
    id: 'en-pdf',
    kind: 'PDF',
    titleKey: 'patent_invention_title',
    subtitleKey: 'patent_invention_subtitle',
    textKey: 'patent_invention_text',
    thumbnail: '/demo/previews/patent-en-1-small.webp',
    source: '/demo/patents/Patent_2620986C1_en.pdf',
    filename: 'Patent_2620986C1_en.pdf',
  },
  {
    id: 'en-certificate',
    kind: 'PNG',
    titleKey: 'patent_certificate_title',
    subtitle: 'English certificate · 2620986',
    textKey: 'patent_certificate_text',
    preview: '/demo/previews/patent-certificate-en.webp',
    thumbnail: '/demo/previews/patent-certificate-en-small.webp',
    source: '/demo/patents/BioTechPatent_en.png',
    filename: 'BioTechPatent_en.png',
  },
  {
    id: 'original-pdf',
    kind: 'PDF',
    titleKey: 'patent_original_title',
    subtitle: '2620986 C1',
    textKey: 'patent_original_text',
    thumbnail: '/demo/previews/patent-ru-1-small.webp',
    source: '/demo/patents/Patent_2620986C1_ru.pdf',
    filename: 'Patent_2620986C1_ru.pdf',
  },
  {
    id: 'google-patents',
    kind: 'ONLINE',
    titleKey: 'google_patents_title',
    subtitle: '2620986 C1 · Google Patents',
    textKey: 'google_patents_text',
    preview: '/demo/previews/google-patents-thumbnail.png',
    source: 'https://patents.google.com/patent/RU2620986C1/en',
    external: true,
  },
  {
    id: 'hemangiomas-chapter',
    kind: 'ONLINE',
    titleKey: 'hemangiomas_chapter_title',
    subtitleKey: 'publication_authors',
    textKey: 'hemangiomas_chapter_text',
    preview: '/demo/previews/publication-record.svg',
    source: 'https://sciencedata.urfu.ru/portal/en/persons/--(ffbec4cd-b593-4af0-a10c-5965d72e1627).html',
    external: true,
  },
  {
    id: 'hemangioma-model',
    kind: 'ONLINE',
    titleKey: 'hemangioma_model_title',
    subtitleKey: 'publication_authors',
    textKey: 'hemangioma_model_text',
    preview: '/demo/previews/publication-record.svg',
    source: 'https://scholar.google.com/citations?user=KNHlJ94AAAAJ',
    external: true,
  },
  {
    id: 'grail',
    kind: 'DOI',
    title: 'GRAIL: Compact Multimodal Similarities for Astronomy Citation Linking',
    subtitle: 'Egor Fedosov · WASP 2026 · ACL Anthology · AstroCLIMB (NASA ADS)',
    textKey: 'grail_text',
    preview: '/demo/previews/publication-record.svg',
    doiUrl: 'https://doi.org/10.18653/2026.wasp-1.11',
    source: 'https://ui.adsabs.harvard.edu/WIESP/2026/accepted_submissions/',
    external: true,
  },
];

const certificates = [
  ['aws', 'PDF', 'AWS Cloud Essentials', 'AWS', 'AWS_Essentials.pdf'],
  ['azure-management-tasks', 'PDF', 'Azure: Get Started with Management Tasks', 'Microsoft Applied Skills', 'Azure_Management_Tasks_Microsoft_Applied_Skills.pdf', 'https://learn.microsoft.com/api/credentials/share/en-gb/egor-fedosov/E2750B10083A5DDC?sharingId=584ADB22FB6E15C6'],
  ['langchain', 'PDF', 'Build AI Autonomous Agents', 'LangChain & Hugging Face', 'Certificate_Build_AI_Autonomous_Agents_with_LangChain_and_Hugging Face.pdf'],
  ['claude-101', 'PDF', 'Claude 101', 'Anthropic Academy', 'Clouade_101.pdf', 'https://verify.skilljar.com/c/578echzjdw5b'],
  ['claude-fluency', 'PDF', 'Claude AI Fluency', 'Anthropic Academy', 'Clouade_AI_Fluency.pdf', 'https://verify.skilljar.com/c/42a2c8rad7ah'],
  ['claude-code', 'PDF', 'Claude Code in Action', 'Anthropic Academy', 'Cloude_Code_In_Action.pdf', 'https://verify.skilljar.com/c/4u54rs82dokd'],
  ['google-ai-essentials', 'PDF', 'Google AI Essentials', 'Google · Specialization', 'Google_AI_Essentials_MHM3ND10EY62.pdf', 'https://coursera.org/verify/specialization/MHM3ND10EY62'],
  ['google-ai-professional-certificate', 'PDF', 'Google AI', 'Google · Professional Certificate', 'Google_AI_Professional_Certificate_8J3QJL2MS4TW.pdf', 'https://coursera.org/verify/professional-cert/8J3QJL2MS4TW'],
  ['ml-specialization', 'PDF', 'Machine Learning Specialization', 'Stanford Online · Course', 'Coursera_Stanford_A_Machine_Learning_COURSE.pdf', 'https://coursera.org/verify/specialization/NRNBSTTHBHTX', 'ml_course_text'],
  ['advanced-algorithms', 'PDF', 'Advanced Learning Algorithms', 'Stanford Online · Course certificate', 'Coursera_Stanford_Advanced_Learning_Algorithms.pdf', 'https://coursera.org/share/242e91b6dbe682074095de2a35ae6014', 'ml_certificate_text'],
  ['reinforcement-learning', 'PDF', 'Reinforcement Learning', 'Stanford Online · Course certificate', 'Coursera_Stanford_Reinforcement_Learning.pdf', 'https://coursera.org/share/2643adfc072f53b5cb6c79f3332e009d', 'ml_certificate_text'],
  ['supervised-learning', 'PDF', 'Supervised Machine Learning', 'Stanford Online · Course certificate', 'Coursera_Stanford_Supervised_Machine_Learning.pdf', 'https://coursera.org/share/0d369ad646eff02cbcc59c3469bd0060', 'ml_certificate_text'],
  ['databricks', 'PDF', 'Databricks', 'Databricks Academy', 'Databricks_Generic_2206_3_1612960_1781711679.pdf', 'https://drive.google.com/file/d/1SDWbVwS-k0hSsUBzk3mZDEt-YUcOODa/view?usp=share_link'],
  ['digital-competences', 'PDF', 'Digital Skills Test Results', 'Europass · European Union · 5 Jul 2026', 'Digital_competences_report.pdf', undefined, 'europass_digital_skills_text'],
  ['ibm-workflows', 'PDF', 'Agentic AI and Agentic Workflows', 'IBM · Course', 'IBM_Agentic_AI_And_Agentic_Workflows_COURSE.pdf', 'https://coursera.org/verify/specialization/I0DR1TLA8G9M', 'agentic_course_text'],
  ['ibm-langchain', 'PDF', 'Agentic AI: LangChain and LangGraph', 'IBM · Course certificate', 'IBM_Agentic_AI_LangChain_LangGraph.pdf', 'https://coursera.org/share/289f0e4826d000f8c7ce42c5a40b990f', 'agentic_certificate_text'],
  ['ibm-frameworks', 'PDF', 'Agentic AI: LangGraph, CrewAI, AutoGen and BeeAI', 'IBM · Course certificate', 'IBM_Agentic_AI_LangGraph_CrewAI_AutoGen_BeeAI.pdf', 'https://coursera.org/share/b00cef55f4093bd0db44827bbccd9154', 'agentic_certificate_text'],
  ['ibm-fundamentals', 'PDF', 'Fundamentals of Building AI Agents', 'IBM · Course certificate', 'IBM_Fundamentals_Building_AI_Agents.pdf', 'https://coursera.org/share/8a40f683363d3e1338bafc035777c23d', 'agentic_certificate_text'],
  ['openai-agents', 'PDF', 'Agents and Workflows', 'OpenAI Academy', 'OpenAI_Agents_And_Workflows.pdf', 'https://academy.openai.com/public/certificate/kyebwfhzky'],
  ['nasa-open-science', 'PDF', 'Open Science Essentials', 'NASA · Certificate of Achievement', 'NASA_Open_Science_Essentials.pdf', 'https://www.credly.com/badges/c3403690-6cfa-4467-ad9f-1f94d0635afd/public_url'],
  ['nasa-open-science-101', 'PDF', 'Open Science 101', 'NASA · Certificate of Achievement', 'NASA_Open_Science_101.pdf', 'https://www.credly.com/badges/72cc87d0-f814-46af-8b00-62faebad6a4e/public_url'],
  ['microsoft-applied-skills', 'PNG', 'Microsoft Applied Skills: Get started developing agents in Microsoft Foundry', 'Microsoft', 'Egor_Fedosov_Microsoft_Applied_Skills.png', 'https://learn.microsoft.com/api/credentials/share/en-gb/egor-fedosov/22CB998D4353459E?sharingId=584ADB22FB6E15C6'],
  ['cisco-data-analytics', 'PDF', 'Data Analytics Essentials', 'Cisco Networking Academy', 'Cisco_Data_Analytics_Essentials.pdf', 'https://www.credly.com/badges/0cb1351a-ff6a-4017-9ba2-d2458f88d64b'],
  ['hugging-face-agents-fundamentals', 'WEBP', 'Fundamentals of Agents', 'Hugging Face Agents Course', 'Hugging_Face_Agents_Fundamentals.webp'],
  ['digital-health-eit', 'PDF', 'Digital Health', 'EIT Health · 10 hours', 'Digital_Health_EIT.pdf'],
  ['cs50-ai', 'PDF', "CS50's Introduction to Artificial Intelligence with Python", 'Harvard University · CS50', 'CS50_Introduction_to_AI_with_Python.pdf', 'https://certificates.cs50.io/f8502d39-e49e-40ef-a6c1-36f1e77c7647.pdf?size=letter'],
  ['ai-applications-healthcare', 'PDF', 'AI Applications in Healthcare', 'Simplilearn SkillUp', 'AI_Applications_in_Healthcare_Simplilearn.pdf'],
  ['bioinformatics-linux', 'PDF', 'Bioinformatics for Biologists: Linux, Bash Scripting, and R', 'Wellcome Connecting Science · FutureLearn', 'Bioinformatics_for_Biologists_Linux_Bash_R.pdf', 'https://www.futurelearn.com/certificates/kc3mzp4'],
  ['langgraph-deep-research', 'PDF', 'Project: Deep Research with LangGraph', 'LangChain Academy', 'Project_Deep_Research_with_LangGraph.pdf', 'https://academy.langchain.com/certificates/xlrwznbcys'],
  ['data-science-analytics', 'PDF', 'Data Science & Analytics', 'HP LIFE · HP Foundation', 'Data_Science_and_Analytics_HP_LIFE.pdf', 'https://www.life-global.org/certificate/96112f00-b143-496b-935b-e3460b4dd70f'],
  ['aacl-ijcnlp-2026', 'PDF', 'AACL-IJCNLP 2026 - Certificate of Attendance', 'Association for Computational Linguistics - November 6-10, 2026', 'AACL_IJCNLP_2026_Certificate_Egor_Fedosov.pdf', 'https://openreview.net/forum?id=UTcSavn1Uo', 'publication_link'],
  ['biohackathon-europe-2026', 'PDF', 'ELIXIR BioHackathon Europe 2026 - Virtual Registration', 'ELIXIR - November 9-13, 2026', 'BioHackathon_Europe_2026_Virtual_Attendance_Egor_Fedosov.pdf'],
  ['nasa-space-apps-2026', 'PNG', 'The 2026 NASA Space Apps Challenge', 'NASA Space Apps Challenge · 2026', 'NASA_Space_Apps_Challenge_2026_Galactic_Problem_Solver.png'],
  ['esa-space-for-everyone-2026', 'PDF', 'Space for Everyone', 'ESA Education · Certificate of Completion · 13 Dec 2026', 'esa_education_-_online_course_certificate.pdf'],
].map(([id, kind, title, subtitle, filename, verificationUrl, textKey]) => ({
  id,
  kind,
  title,
  subtitle,
  filename,
  source: `/demo/certifications/${filename}`,
  verificationUrl,
  textKey,
  thumbnail: `/demo/previews/certifications/${filename.replace(/\.[^.]+$/, '.webp')}`,
  preview: kind === 'PDF' && !['bioinformatics-linux', 'digital-competences'].includes(id)
    ? `/demo/previews/pages/certifications/${filename.replace(/\.pdf$/, '.webp')}`
    : undefined,
}));

const sections = {
  patent: { key: 'patent', documents: patentDocuments },
  cert: { key: 'certificates', documents: certificates },
  cultural: { key: 'cultural', documents: culturalDocuments },
};

function GlobeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="nav-icon">
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3.8 12h16.4M12 3.5c2.1 2.3 3.2 5.1 3.2 8.5s-1.1 6.2-3.2 8.5c-2.1-2.3-3.2-5.1-3.2-8.5S9.9 5.8 12 3.5Z" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="copy-icon">
      <rect x="8" y="8" width="10" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 8V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function PreviewModal({ document, onClose, t }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  if (!document) return null;
  const isPdf = document.kind === 'PDF';
  const pagePreview = isPdf && Boolean(document.preview) && !failed;
  const useFrame = isPdf && !pagePreview;
  const previewTitle = `${t('preview')}: ${document.title}`;

  return (
    <div className="preview-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="preview-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="preview-toolbar">
          <div>
            <p className="eyebrow">{t('preview')}</p>
            <h2 id="preview-title">{document.title}</h2>
          </div>
          <div className="preview-actions">
            {pagePreview && (
              <Button small rounded inline onClick={() => window.open(document.source, '_blank', 'noopener,noreferrer')}>
                {t('open_pdf')}
              </Button>
            )}
            {!document.external && (
              <Button small rounded inline className="preview-download" onClick={() => downloadFile(document)}>
                {document.kind === 'PDF' ? t('download_pdf') : t('download_image')}
              </Button>
            )}
            <Button small rounded inline onClick={onClose} aria-label={t('close_preview')}>
              {t('close')}
            </Button>
          </div>
        </div>
        <div className="preview-content">
          {!loaded && !useFrame && (
            <img className="preview-placeholder" src={document.thumbnail ?? document.preview} alt="" />
          )}
          {useFrame ? (
            <iframe title={previewTitle} src={document.source} />
          ) : (
            <img
              className={pagePreview ? `pdf-preview${zoomed ? ' zoomed' : ''}` : 'image-preview'}
              src={failed ? document.source : document.preview ?? document.source}
              alt={previewTitle}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              onClick={pagePreview ? () => setZoomed(!zoomed) : undefined}
              role={pagePreview ? 'button' : undefined}
              tabIndex={pagePreview ? 0 : undefined}
              aria-pressed={pagePreview ? zoomed : undefined}
              onKeyDown={(event) => {
                if (pagePreview && (event.key === 'Enter' || event.key === ' ')) {
                  event.preventDefault();
                  setZoomed(!zoomed);
                }
              }}
            />
          )}
        </div>
      </section>
    </div>
  );
}

function downloadFile(document) {
  const anchor = window.document.createElement('a');
  anchor.href = document.source;
  anchor.download = document.filename;
  window.document.body.append(anchor);
  anchor.click();
  anchor.remove();
}

const GlassListItem = React.forwardRef(function GlassListItem(props, ref) {
  return <Glass component="li" ref={ref} {...props} />;
});

function DocumentListItem({ document, onPreview, onCopy, t, lz }) {
  const title = document.titleKey ? t(document.titleKey) : document.title;
  const subtitle = document.subtitleKey ? t(document.subtitleKey) : document.subtitle;
  const text = document.textKey ? t(document.textKey) : document.description?.[lz] ?? t('certificate_file');
  const copyUrl = document.verificationUrl || new URL(document.source, window.location.origin).href;
  const isExternalLink = document.textKey === 'publication_link' || document.kind === 'DOI' ||
    (document.cultural && document.verificationUrl);
  const sourceUrls = document.doiUrl ? [document.doiUrl, copyUrl] : [copyUrl];
  const activateSource = (url) => isExternalLink
    ? window.open(url === document.doiUrl ? `${url}?noredirect` : url, '_blank', 'noopener,noreferrer')
    : onCopy(url);
  const showFullUrl = document.id.startsWith('nasa-open-science') || document.kind === 'DOI';

  const open = () => {
    if (document.external) {
      window.open(document.source, '_blank', 'noopener,noreferrer');
      return;
    }
    onPreview({ ...document, title });
  };

  return (
    <ListItem
      component={GlassListItem}
      link
      dividers
      chevronMaterial={false}
      className="document-list-item cursor-pointer"
      innerClassName={document.cultural || showFullUrl ? "min-w-0" : undefined}
      title={title}
      subtitle={subtitle}
      text={text}
      footer={sourceUrls.map((url) => (
        <span
          key={url}
          role={isExternalLink ? 'link' : 'button'}
          tabIndex={0}
          className={`document-source${showFullUrl ? ' document-source-full' : ''}`}
          title={url === document.doiUrl ? t('open_doi') : url}
          onClick={(event) => {
            event.stopPropagation();
            event.preventDefault();
            activateSource(url);
          }}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            event.stopPropagation();
            activateSource(url);
          }}
        >
          {showFullUrl || url.length <= 58 ? url : `${url.slice(0, 56)}..`}
        </span>
      ))}
      media={
        <span
          role="button"
          tabIndex={0}
          className={document.cultural ? "document-thumbnail cultural-thumbnail" : "document-thumbnail"}
          aria-label={`${t('preview')}: ${title}`}
          onClick={(event) => {
            event.stopPropagation();
            event.preventDefault();
            open();
          }}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            event.stopPropagation();
            open();
          }}
        >
          <img src={document.thumbnail ?? document.preview} loading="lazy" decoding="async" alt="" />
          <span>{document.kind}</span>
        </span>
      }
      linkProps={{
        onPointerEnter: () => {
          if (document.external || !document.preview || !document.thumbnail) return;
          const image = new Image();
          image.src = document.preview;
        },
        href: document.external ? document.source : '#preview',
        target: document.external ? '_blank' : undefined,
        rel: document.external ? 'noreferrer' : undefined,
        onClick: (event) => {
          event.preventDefault();
          open();
        },
      }}
    />
  );
}

function currentSection() {
  const route = window.location.pathname.replace(/\/(?:index\.html)?$/, '').split('/').pop();
  return Object.hasOwn(sections, route) ? route : 'patent';
}

function AppContent() {
  const [section, setSection] = useState(currentSection);
  const [lz, setLz] = useState('en');
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [notificationOpened, setNotificationOpened] = useState(false);
  const { key, documents } = sections[section];
  const t = (name) => l_[name]?.[lz] ?? l_[name]?.en ?? name;
  const pageTitle = t(`${key}_title`);
  const navbarTitle = section === 'cert' ? pageTitle : t(`nav_${key}`);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem('demo-language');
    if (languages.some(([code]) => code === savedLanguage)) setLz(savedLanguage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lz;
    document.title = section === 'cultural' ? `${t('nav_cultural')} | Egor Fedosov` : section === 'cert' ? pageTitle : 'Patent 2620986 C1';
    window.localStorage.setItem('demo-language', lz);
  }, [lz, section, pageTitle]);

  useEffect(() => {
    if (!notificationOpened) return undefined;
    const timeout = window.setTimeout(() => setNotificationOpened(false), 2600);
    return () => window.clearTimeout(timeout);
  }, [notificationOpened]);

  useEffect(() => {
    const onPopState = () => {
      setSection(currentSection());
      setSelectedDocument(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (target) => {
    if (section !== target) {
      window.history.pushState(null, '', `${import.meta.env.BASE_URL}${target}/`);
      setSection(target);
    }
    window.document.querySelector('.patent-page').scrollTop = 0;
  };
  const handleSetLz = (event) => setLz(event.target.value);

  const copyToClipboard = async (value = window.location.href) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const area = window.document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      window.document.body.append(area);
      area.select();
      window.document.execCommand('copy');
      area.remove();
    }
    setNotificationOpened(false);
    window.setTimeout(() => setNotificationOpened(true), 0);
  };

  return (
    <App theme="ios" className="k-ios patent-app">
      <Page className="patent-page">
        <Navbar
          left={
            <button className="nav-left-action" type="button" onClick={() => navigate('patent')} aria-label={t('nav_patent')}>
              <GlobeIcon />
            </button>
          }
          title={navbarTitle.length > 24 ? `${navbarTitle.slice(0, 24)}..` : navbarTitle}
          titleClassName="navbar-heading"
          subtitleClassName="navbar-subtitle"
          subtitle={<span onClick={() => copyToClipboard()}>{t('copy_link')}</span>}
          style={{ letterSpacing: '-0.5px', fontSize: '8px' }}
          className="cursor-pointer text-sm patent-navbar"
          centerTitle
          right={
            <List className="language-picker cursor-pointer">
              <ListInput type="select" dropdown value={lz} className="cursor-pointer" onChange={handleSetLz} aria-label={t('language')}>
                {languages.map(([code, flag]) => <option key={code} value={code}>{flag}</option>)}
              </ListInput>
            </List>
          }
        />

        <header className="hero">
          <Glass className="hero-glass rounded-3xl p-6 sm:p-9">
            <p className="eyebrow">{t(`${key}_eyebrow`)}</p>
            <h1>{pageTitle}</h1>
            <p className="hero-description">{t(`${key}_description`)}</p>
            <Button clear rounded className="copy-link" onClick={() => copyToClipboard()}>
              <CopyIcon />
              {t('copy_link')}
            </Button>
          </Glass>
        </header>

        <Block className="segment-block">
          <Glass className="rounded-2xl p-2">
            <Segmented strong rounded>
              {Object.entries(sections).map(([target, tab]) => (
                <SegmentedButton
                  key={target}
                  className="section-tab"
                  active={section === target}
                  aria-current={section === target ? 'page' : undefined}
                  onClick={() => navigate(target)}
                >
                  <span className="section-label">{t(`nav_${tab.key}`)}</span>
                  <sup className="segment-count">{tab.documents.length}</sup>
                </SegmentedButton>
              ))}
            </Segmented>
          </Glass>
        </Block>

        <BlockTitle className="documents-title">{t('materials')}</BlockTitle>
        <Block className="documents-block">
          <Glass highlight={false} className="documents-glass rounded-3xl">
            <List strong inset dividers className={section === 'cultural' ? "documents-list cultural-list" : "documents-list"}>
              {documents.map((document) => (
                <DocumentListItem
                  key={document.id}
                  document={document}
                  onPreview={setSelectedDocument}
                  onCopy={copyToClipboard}
                  t={t}
                  lz={lz}
                />
              ))}
            </List>
          </Glass>
        </Block>

        <Block className="notice-block">
          <p>{t('notice')}</p>
        </Block>
      </Page>
      <Notification
        opened={notificationOpened}
        icon={<CopyIcon />}
        title={t('link_copied')}
        titleRightText={t('now')}
        subtitle={pageTitle}
        text={t('link_copied_description')}
        onClick={() => setNotificationOpened(false)}
      />
      <PreviewModal key={selectedDocument?.id} document={selectedDocument} onClose={() => setSelectedDocument(null)} t={t} />
    </App>
  );
}

createRoot(document.getElementById('root')).render(<AppContent />);
