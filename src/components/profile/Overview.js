import doctorEmblem from 'assets/doctor-emblem.svg';
import Icon from 'components/common/Icon';
import SiteLink from 'components/common/SiteLink';

const Overview = ({ t }) => {
  return (
    <section id='overview' className='overview'>
      <div className='hero-content'>
        <p className='hero-specialty'>{t('Endocrinology & Metabolic Diseases')}</p>
        <h1>
          Rıza Gökhan{' '}
          <span className='hero-surname'>
            Baykal<span className='degree'>, MD</span>
          </span>
        </h1>
        <p className='hero-description'>
          {t(
            'Patient information and academic work in endocrinology and metabolic diseases, together in one place.',
          )}
        </p>
        <div className='hero-actions'>
          <SiteLink className='primary-button' to='/patient-advice'>
            {t('Patient recommendations')} <Icon name='arrow' />
          </SiteLink>
          <SiteLink className='inline-link' to='/academic-profile'>
            {t('Academic profile')} <Icon name='arrow' />
          </SiteLink>
        </div>
      </div>
      <div className='hero-profile'>
        <div className='hero-emblem' aria-hidden='true'>
          <img src={doctorEmblem} alt='' />
        </div>
        <div className='hero-appointment'>
          <span className='current-label'>{t('CURRENT APPOINTMENT')}</span>
          <p className='appointment-title'>
            {t('Specialist in Endocrinology & Metabolic Diseases')}
          </p>
          <div className='appointment-location'>
            <Icon name='pin' />
            <p>{t('Mardin Training and Research Hospital · Türkiye')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Overview;
