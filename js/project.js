// Страница проекта (project.html?id=...).
// Все проекты описаны в списке PROJECTS ниже: чтобы добавить новый проект,
// достаточно добавить сюда объект и сделать карточку со ссылкой project.html?id=<id>.

const PROJECTS = {
  rise: {
    number: '009', name: 'RISE Café', type: 'Кафе',
    cover: 'img/Projects/rise-cover.webp',
    coverPortrait: 'img/Projects/rise-cover-portrait.webp',
    info: {
      year: '2026',
      credits: [
        { role: 'Дизайн', names: ['Бондарь Ольга', 'Лазуренко Єлизавета'] },
        { role: 'Креслення', names: ['Нестеренко Катерина'] },
        { role: '3D візуалізація', names: ['Лазарев Артем'] },
        { role: 'Фото', names: ['Карєв Євген'] }
      ],
      text: [
        'Інтер’єр кафе побудований на поєднанні природних матеріалів, м’якого світла та живої зелені. Тепла фактура тонованої фанери створює камерний фон, а округлі форми меблів додають простору м’якості та невимушеності.',
        'Головним акцентом інтер’єру стала барна стійка, облицьована вишневою керамічною плиткою в поєднанні з рельєфним склом та нержавіючою сталлю.',
        'Фінікові пальми, що сягають стелі, додають простору виразності та формують відчуття затишного міського оазису.'
      ]
    },
    // фотографии проекта (по порядку сверху вниз). wide: true — фото на всю ширину,
    // остальные (вертикальные) идут парами по две в ряд
    gallery: [
      { src: 'img/Projects/rise/rise-01.webp' },
      { src: 'img/Projects/rise/rise-02.webp' },
      { src: 'img/Projects/rise/rise-03.webp' },
      { src: 'img/Projects/rise/rise-04.webp' },
      { src: 'img/Projects/rise/rise-05.webp', wide: true },
      { src: 'img/Projects/rise/rise-06.webp' },
      { src: 'img/Projects/rise/rise-07.webp' },
      { src: 'img/Projects/rise/rise-08.webp', wide: true }
    ]
  },
  kandinsky: {
    number: '001', name: 'ЖК «Кандинський»', type: 'Квартира',
    cover: 'img/Hero/Hero2.webp'
  },
  hs002: {
    number: '006', name: 'HS_002', type: 'Приватний будинок',
    cover: 'img/Projects/hs002-cover.webp',
    coverPosition: '50% 54%',
    info: {
      year: '[Рік]',
      credits: [
        { role: 'Команда', names: ['[Ім’я Прізвище]'] },
        { role: 'Креслення', names: ['[Ім’я Прізвище]'] },
        { role: '3D візуалізація', names: ['[Ім’я Прізвище]'] },
        { role: 'Фотограф', names: ['[Ім’я Прізвище]'] }
      ],
      text: [
        'Будинок на лісовій ділянці зі схилом, спроєктований так, щоб природа залишалася головною. Чистий силует із двосхилим дахом у темному металі доповнюють колона з природного каменю, вертикальна дерев’яна обшивка та панорамне скління на всю висоту фасаду.',
        'Перший поверх відкривається на криту терасу з вуличним каміном — місце, де можна проводити вечори просто неба. Над нею проходить балкон уздовж усього фасаду, а теплий світлодіодний контур під навісом підкреслює горизонталь будинку в сутінках.',
        'Ландшафт продовжує архітектуру: сходи з бетонних блоків, злаки, валуни й гравійний майданчик із чашею для вогню на підпірній стінці з габіонів ведуть від будинку вниз до лісу.',
        'Усередині — спокійна тепла палітра: штукатурка, світлий дуб і великоформатний керамограніт. Вітальня з чорною дров’яною піччю та нішею для дров перетікає в їдальню з довгим дубовим столом, а заокруглені стіни й м’яке світло роблять простір цілісним.'
      ]
    },
    gallery: [
      { src: 'img/Projects/hs002/hs002-01.webp', cls: 'r23' },
      { src: 'img/Projects/hs002/hs002-02.webp', cls: 'r23' },
      { src: 'img/Projects/hs002/hs002-03.webp', wide: true, cls: 'r1610' },
      { src: 'img/Projects/hs002/hs002-04.webp', cls: 'r23', pos: '64% 50%' },
      { src: 'img/Projects/hs002/hs002-05.webp', cls: 'r23' },
      { src: 'img/Projects/hs002/hs002-06.webp', wide: true, cls: 'r1610' },
      { src: 'img/Projects/hs002/hs002-07.webp', cls: 'r23' },
      { src: 'img/Projects/hs002/hs002-08.webp', cls: 'r23' }
    ]
  },
  shidnytsia: {
    number: '005', name: 'Селище Східниця', type: 'Приватний будинок',
    cover: 'img/Hero/Hero3.webp'
  },
  grace: {
    number: '007', name: 'Grace', type: 'Ресторан',
    cover: 'img/Projects/grace-cover.webp',
    coverPosition: '50% 42%',
    info: {
      year: '[Рік]',
      type: 'Ресторан з терасою',
      credits: [
        { role: 'Команда', names: ['[Ім’я Прізвище]'] },
        { role: 'Креслення', names: ['[Ім’я Прізвище]'] },
        { role: '3D візуалізація', names: ['[Ім’я Прізвище]'] },
        { role: 'Фотограф', names: ['[Ім’я Прізвище]'] }
      ],
      text: [
        'Ресторан із літньою терасою, побудований на теплих природних фактурах: рельєфна штукатурка, травертин, світле дерево і льон. Денне світло з панорамних вікон стає частиною інтер’єру — воно малює тіні на стінах і змінює настрій залу впродовж дня.',
        'Головний акцент — підвісні світильники з довгого натурального волокна, що м’яко розсіюють світло над столами. Їх доповнюють крісла з гнутого дерева, оксамитові дивани та столи на масивних опорах.',
        'Теракотова стіна в одній із зон і теплі відтінки у вбиральні додають глибини, а керамічний посуд ручної роботи з тисненням GRACE продовжує мову інтер’єру на столі.'
      ]
    },
    gallery: [
      { src: 'img/Projects/grace/grace-01.webp', cls: 'r45' },
      { src: 'img/Projects/grace/grace-02.webp', cls: 'r45' },
      { src: 'img/Projects/grace/grace-03.webp', cls: 'third' },
      { src: 'img/Projects/grace/grace-04.webp', cls: 'third' },
      { src: 'img/Projects/grace/grace-05.webp', cls: 'third' },
      { src: 'img/Projects/grace/grace-06.webp', cls: 'r45' },
      { src: 'img/Projects/grace/grace-07.webp', cls: 'r45' },
      { src: 'img/Projects/grace/grace-08.webp', cls: 'third' },
      { src: 'img/Projects/grace/grace-09.webp', cls: 'third' },
      { src: 'img/Projects/grace/grace-10.webp', cls: 'third' },
      { src: 'img/Projects/grace/grace-11.webp', cls: 'r45' },
      { src: 'img/Projects/grace/grace-12.webp', cls: 'r45' }
    ]
  },
  p55: {
    number: '004', name: 'P_55', type: 'Апартаменти',
    cover: 'img/Projects/project-03.webp'
  },
  f001: {
    number: '003', name: 'F_001', type: 'Апартаменти',
    cover: 'img/Projects/project-04.webp'
  },
  p22: {
    number: '002', name: 'P_22', type: 'Апартаменти',
    cover: 'img/Projects/project-01.webp'
  },
  lapki: {
    number: '008', name: 'Lapki', type: 'Салон для хвостатих',
    cover: 'img/Projects/lapki-cover.webp',
    info: {
      year: '2023',
      type: 'Грумінг салон з готелем для тварин',
      credits: [
        { role: 'Команда', names: ['Ольга Бондарь'] },
        { role: 'Креслення', names: ['Єлизавета Тимощук'] },
        { role: '3D візуалізація', names: ['Галина Кирилюк'] },
        { role: 'Фотограф', names: ['Євген Карєв'] }
      ],
      text: [
        'Простір для тварин і їхніх людей: зоомагазин, грумінг, готель і ветеринарний кабінет під одним дахом. Світла основа, пастельні рожевий і м’ятний та м’які заокруглені форми роблять візит легким — і для власника, і для улюбленця.',
        'Серце залу — скляна кімната для котів над рецепцією, з мотузковим містком і гексагональними полицями, з яких котики спостерігають за світом. Рифлена рецепція та острівні вітрини на сталевій основі підхоплюють ритм арок на стелажах.',
        'У сервісній зоні настрій змінюється: рожевий онікс у грумінг-кімнаті, неонові лапи в готелі для тварин і зелене світло у вбиральні роблять кожне приміщення впізнаваним.'
      ]
    },
    gallery: [
      { src: 'img/Projects/lapki/lapki-01.webp' },
      { src: 'img/Projects/lapki/lapki-02.webp' },
      { src: 'img/Projects/lapki/lapki-03.webp', wide: true },
      { src: 'img/Projects/lapki/lapki-04.webp' },
      { src: 'img/Projects/lapki/lapki-05.webp' },
      { src: 'img/Projects/lapki/lapki-06.webp', wide: true },
      { src: 'img/Projects/lapki/lapki-07.webp' },
      { src: 'img/Projects/lapki/lapki-08.webp' },
      { src: 'img/Projects/lapki/lapki-09.webp', wide: true },
      { src: 'img/Projects/lapki/lapki-10.webp' },
      { src: 'img/Projects/lapki/lapki-11.webp' }
    ]
  }
};

const PROJECT_ORDER = ['rise', 'lapki', 'grace', 'hs002', 'f001'];

(function () {
  const id = new URLSearchParams(window.location.search).get('id');
  const project = Object.prototype.hasOwnProperty.call(PROJECTS, id) ? PROJECTS[id] : null;

  // Проєкти, яких немає в PROJECT_ORDER, приховані (дані лишаються вище)
  if (!project || PROJECT_ORDER.indexOf(id) === -1) {
    window.location.replace('404.html');
    return;
  }

  document.title = project.name + ' — BON';

  const img = document.getElementById('projectCover');
  const hero = img.closest('.project-hero');
  const showHero = () => hero.classList.add('ready');
  img.addEventListener('load', showHero);
  img.addEventListener('error', showHero);

  const portrait = document.getElementById('projectCoverPortrait');
  if (project.coverPortrait) portrait.srcset = project.coverPortrait;
  else portrait.remove();

  img.src = project.cover;
  if (project.coverPosition) img.style.objectPosition = project.coverPosition;
  if (img.complete) showHero();
  img.alt = project.name;

  document.getElementById('projectCaption').textContent = project.name;

  if (project.info) {
    const info = project.info;
    document.getElementById('projectYear').textContent = info.year + ' · ' + (info.type || project.type);

    const credits = document.getElementById('projectCredits');
    info.credits.forEach(item => {
      const group = document.createElement('div');
      group.className = 'project-credit';
      const role = document.createElement('p');
      role.className = 'project-credit-role';
      role.textContent = item.role;
      group.appendChild(role);
      item.names.forEach(name => {
        const line = document.createElement('p');
        line.textContent = name;
        group.appendChild(line);
      });
      credits.appendChild(group);
    });

    const text = document.getElementById('projectText');
    info.text.forEach(paragraph => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      text.appendChild(p);
    });

    document.getElementById('projectAbout').hidden = false;
  }

  const nextId = PROJECT_ORDER[(PROJECT_ORDER.indexOf(id) + 1) % PROJECT_ORDER.length];
  const next = PROJECTS[nextId];
  if (next) {
    document.getElementById('nextProject').href = 'project.html?id=' + nextId;
    document.getElementById('nextProjectMeta').textContent = next.number + ' · ' + next.type;
    document.getElementById('nextProjectName').textContent = next.name;
    const nextImg = document.getElementById('nextProjectImg');
    nextImg.src = next.cover;
    nextImg.alt = next.name;
  }

  if (project.gallery && project.gallery.length) {
    const gallery = document.getElementById('projectGallery');
    project.gallery.forEach(photo => {
      const img = document.createElement('img');
      img.className = 'project-photo' + (photo.wide ? ' wide' : '') + (photo.cls ? ' ' + photo.cls : '');
      img.src = photo.src;
      if (photo.pos) img.style.objectPosition = photo.pos;
      img.alt = project.name;
      img.loading = 'lazy';
      img.decoding = 'async';
      gallery.appendChild(img);
    });
    gallery.hidden = false;
  }
})();
