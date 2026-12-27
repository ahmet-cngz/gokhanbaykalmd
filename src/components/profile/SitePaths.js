import Icon from 'components/common/Icon';
import SiteLink from 'components/common/SiteLink';
import cvData from 'data/cv.json';

const SitePaths = ({ t }) => {
  const presentationCount = cvData.presentations.reduce(
    (total, group) => total + group.items.length,
    0,
  );

  return (
    <div className='site-paths'>
      <SiteLink className='patient-path' to='/patient-advice'>
        <span className='path-icon'>
          <Icon name='book' />
        </span>
        <h2>{t('Patient recommendations')}</h2>
        <p>{t('Browse notes by topic and save a link for later.')}</p>
        <span className='path-arrow' aria-hidden='true'>
          <Icon name='arrow' />
        </span>
      </SiteLink>
      <SiteLink className='academic-path' to='/academic-profile'>
        <span className='path-icon'>
          <Icon name='research' />
        </span>
        <h2>{t('Academic profile')}</h2>
        <p>{t('Explore qualifications, publications, and scientific contributions.')}</p>
        <div className='path-stats'>
          <span>
            <strong>{cvData.publications.length}</strong> {t('publications')}
          </span>
          <span>
            <strong>{presentationCount}</strong> {t('presentations')}
          </span>
        </div>
        <span className='path-arrow' aria-hidden='true'>
          <Icon name='arrow' />
        </span>
      </SiteLink>
    </div>
  );
};

export default SitePaths;
