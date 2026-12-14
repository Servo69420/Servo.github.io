'use strict';

// LD11: local feedback demonstration. No network request or contact storage.
const feedbackForm = document.querySelector('#feedback-form');
const feedbackFields = [...feedbackForm.querySelectorAll('input')];
const touchedFields = new Set();
const submitFeedback = document.querySelector('#submit-feedback');
const formResult = document.querySelector('#form-result');

function formatLithuanianPhone(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('370')) digits = digits.slice(3);
  // Also accept a pasted domestic number, e.g. 061234567.
  if (digits.startsWith('0') && digits.length > 8) digits = digits.slice(1);
  digits = digits.slice(0, 8);
  if (!digits) return '';
  return '+370 ' + digits.slice(0, 3) + (digits.length > 3 ? ' ' + digits.slice(3) : '');
}

function fieldError(field) {
  const value = field.value.trim();
  if (!value) return 'Užpildykite šį lauką.';
  if (['firstName', 'lastName'].includes(field.name) && !/^\p{L}+$/u.test(value)) {
    return 'Naudokite tik raides (lietuviškos raidės tinka).';
  }
  if (
    field.name === 'email' &&
    (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || field.validity.typeMismatch)
  ) {
    return 'Įrašykite tinkamą el. pašto adresą.';
  }
  if (field.name === 'phone' && !/^\+370 6\d{2} \d{5}$/.test(value)) {
    return 'Reikia 8 skaitmenų, pradedant 6: +370 6xx xxxxx.';
  }
  if (
    field.type === 'number' &&
    (!Number.isInteger(Number(value)) || Number(value) < 1 || Number(value) > 10)
  ) {
    return 'Įrašykite sveikąjį skaičių nuo 1 iki 10.';
  }
  return '';
}

function validateFeedback() {
  let valid = true;
  feedbackFields.forEach((field) => {
    const error = fieldError(field);
    if (error) valid = false;
    const showError = touchedFields.has(field.id) && Boolean(error);
    field.setAttribute('aria-invalid', String(showError));
    document.getElementById(field.id + '-error').textContent = showError ? error : '';
  });
  submitFeedback.disabled = !valid;
  return valid;
}

feedbackFields.forEach((field) => {
  field.addEventListener('input', () => {
    if (field.name === 'phone') field.value = formatLithuanianPhone(field.value);
    touchedFields.add(field.id);
    // Do not leave an old result visible after its source values change.
    formResult.hidden = true;
    formResult.replaceChildren();
    validateFeedback();
  });
  field.addEventListener('blur', () => {
    touchedFields.add(field.id);
    validateFeedback();
  });
});

feedbackForm.addEventListener('submit', (event) => {
  event.preventDefault();
  feedbackFields.forEach((field) => touchedFields.add(field.id));
  if (!validateFeedback()) return;
  const data = Object.fromEntries(
    feedbackFields.map((field) => [
      field.name,
      field.type === 'number' ? Number(field.value) : field.value.trim(),
    ])
  );
  console.log('Kontaktų formos demonstracija:', data);
  const labels = {
    firstName: 'Vardas',
    lastName: 'Pavardė',
    email: 'El. paštas',
    phone: 'Tel. Numeris',
    address: 'Adresas',
    clarity: 'Informacijos aiškumas',
    design: 'Dizainas',
    usability: 'Naudojimo patogumas',
  };
  formResult.replaceChildren();
  const heading = document.createElement('h3');
  heading.textContent = 'Vietinė duomenų suvestinė';
  formResult.append(heading);
  Object.entries(data).forEach(([key, value]) => {
    const line = document.createElement('p');
    // Text nodes ensure submitted markup is never executed.
    line.textContent = `${labels[key]}: ${value}`;
    formResult.append(line);
  });
  const average = document.createElement('p');
  average.className = 'rating-average';
  average.textContent = `${data.firstName} ${data.lastName}: ${((data.clarity + data.design + data.usability) / 3).toFixed(2)}`;
  formResult.append(average);
  formResult.hidden = false;
});

feedbackForm.addEventListener('reset', () => {
  touchedFields.clear();
  feedbackFields.forEach((field) => {
    field.value = '';
    field.removeAttribute('aria-invalid');
    document.getElementById(field.id + '-error').textContent = '';
  });
  formResult.replaceChildren();
  formResult.hidden = true;
  submitFeedback.disabled = true;
});

// LD12: demonstration states, not a claim about the CV owner's proficiency.
const initialSkills = [
  { id: 'html', name: 'Semantinis HTML', status: 'learning', xp: 30 },
  { id: 'css', name: 'Prisitaikantis CSS', status: 'learning', xp: 40 },
  { id: 'javascript', name: 'JavaScript ir DOM', status: 'learning', xp: 50 },
  { id: 'seo', name: 'SEO pagrindai', status: 'planned', xp: 30 },
  { id: 'matlab', name: 'MATLAB vizualizacijos', status: 'planned', xp: 40 },
  { id: 'rag', name: 'RAG ir vaizdo kontekstas', status: 'planned', xp: 70 },
  { id: 'rocm', name: 'ROCm ekosistema', status: 'planned', xp: 60 },
  { id: 'patching', name: 'Activation patching', status: 'planned', xp: 80 },

];
const skillStatuses = { planned: 'Planuojama', learning: 'Mokomasi', done: 'Atlikta' };
const storageKey = 'adomas-cv-skill-demo-v1';
let skills = initialSkills.map((skill) => ({ ...skill }));
const storageStatus = document.querySelector('#storage-status');

function restoreSkills() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (
      !Array.isArray(saved) ||
      saved.length !== initialSkills.length ||
      new Set(saved.map((item) => item?.id)).size !== initialSkills.length ||
      !saved.every(
        (item) =>
          item &&
          initialSkills.some((skill) => skill.id === item.id) &&
          Object.hasOwn(skillStatuses, item.status)
      )
    )
      throw new Error('Invalid stored board');
    // Keep trusted names and XP; restore only recognized status values.
    skills = initialSkills.map((skill) => ({
      ...skill,
      status: saved.find((item) => item.id === skill.id).status,
    }));
    storageStatus.textContent = 'Atkurta šioje naršyklėje išsaugota lenta.';
  } catch {
    storageStatus.textContent = 'Išsaugotos lentos perskaityti nepavyko. Rodoma pradinė būsena.';
  }
}

function saveSkills() {
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify(skills.map(({ id, status }) => ({ id, status })))
    );
    storageStatus.textContent = 'Pažanga išsaugota šioje naršyklėje.';
  } catch {
    storageStatus.textContent =
      'Saugykla nepasiekiama. Lenta veikia, bet pakeitimai išliks tik iki perkrovimo.';
  }
}

function calculateProgress(items) {
  const completed = items.filter((skill) => skill.status === 'done');
  const xp = completed.reduce((sum, skill) => sum + skill.xp, 0);
  let level, rank, start, next;
  if (xp >= 300) {
    level = 4;
    rank = 'Profesionalas';
    start = 300;
    next = null;
  } else if (xp >= 150) {
    level = 3;
    rank = 'Specialistas';
    start = 150;
    next = 300;
  } else if (xp >= 50) {
    level = 2;
    rank = 'Praktikantas';
    start = 50;
    next = 150;
  } else {
    level = 1;
    rank = 'Pradedantysis';
    start = 0;
    next = 50;
  }
  return {
    xp,
    level,
    rank,
    next,
    count: items.length,
    done: completed.length,
    percent: items.length ? Math.round((completed.length / items.length) * 100) : 0,
    progress: next === null ? 100 : ((xp - start) / (next - start)) * 100,
  };
}

function renderSkills(focusId) {
  const board = document.querySelector('#skill-board');
  board.replaceChildren();
  Object.entries(skillStatuses).forEach(([status, title]) => {
    const column = document.createElement('div');
    column.className = 'kanban-column ' + status;
    const heading = document.createElement('h3');
    const group = skills.filter((skill) => skill.status === status);
    heading.textContent = `${title} · ${group.length}`;
    column.append(heading);
    group.forEach((skill) => {
      const card = document.createElement('article');
      card.className = 'skill-card';
      const name = document.createElement('h4');
      name.textContent = skill.name;
      const xp = document.createElement('span');
      xp.className = 'xp-badge';
      xp.textContent = `${skill.xp} XP`;
      const label = document.createElement('label');
      label.className = 'visually-hidden';
      label.htmlFor = 'status-' + skill.id;
      label.textContent = skill.name + ': būsena';
      const select = document.createElement('select');
      select.id = label.htmlFor;
      Object.entries(skillStatuses).forEach(([value, text]) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = text;
        option.selected = value === skill.status;
        select.append(option);
      });
      select.addEventListener('change', () => changeSkillStatus(skill.id, select.value));
      card.append(name, xp, label, select);
      column.append(card);
    });
    if (!group.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-column';
      empty.textContent = 'Šioje skiltyje dar nėra įgūdžių.';
      column.append(empty);
    }
    board.append(column);
  });
  if (focusId) document.getElementById('status-' + focusId)?.focus({ preventScroll: true });
}

function updateAvatar(level) {
  const avatar = document.querySelector('#level-avatar');
  if (level === 4) avatar.src = 'assets/img/level-4.svg';
  else if (level === 3) avatar.src = 'assets/img/level-3.svg';
  else if (level === 2) avatar.src = 'assets/img/level-2.svg';
  else avatar.src = 'assets/img/level-1.svg';
  avatar.alt = `Mokymosi personažas, ${level} lygis`;
}

function renderAchievements(progress) {
  const achievements = [
    { name: 'Įgūdžių atradėjas', hint: 'Atlikite bent 1 įgūdį', unlocked: progress.done >= 1 },
    { name: 'Įgūdžių meistras', hint: 'Atlikite bent 4 įgūdžius', unlocked: progress.done >= 4 },
    { name: 'Įgūdžių ekspertas', hint: 'Pasiekite 4 lygį', unlocked: progress.level === 4 },
  ];
  const container = document.querySelector('#achievements');
  container.replaceChildren();
  achievements.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'achievement' + (item.unlocked ? ' unlocked' : '');
    const name = document.createElement('h4');
    name.textContent = item.name;
    const hint = document.createElement('p');
    hint.textContent = item.hint;
    const state = document.createElement('span');
    state.textContent = item.unlocked ? 'Atrakinta' : 'Neatrakinta';
    card.append(name, hint, state);
    container.append(card);
  });
}

function updateProgress(announce = false) {
  const progress = calculateProgress(skills);
  document.querySelector('#rank-label').textContent = `${progress.level} lygis · ${progress.rank}`;
  document.querySelector('#xp-label').textContent = `${progress.xp} XP`;
  document.querySelector('#xp-fill').style.width = progress.progress + '%';
  document
    .querySelector('#xp-progress')
    .setAttribute('aria-valuenow', String(Math.round(progress.progress)));
  document.querySelector('#next-level').textContent =
    progress.next === null
      ? 'Pasiektas aukščiausias demonstracijos lygis.'
      : `Iki kito lygio: ${progress.next - progress.xp} XP · ${Math.round(progress.progress)}% šio lygio`;
  document.querySelector('#skill-count').textContent = progress.count;
  document.querySelector('#done-count').textContent = progress.done;
  document.querySelector('#done-percent').textContent = progress.percent + '%';
  updateAvatar(progress.level);
  renderAchievements(progress);
  if (announce)
    document.querySelector('#board-announcement').textContent =
      `${progress.xp} XP. ${progress.level} lygis, ${progress.rank}. Atlikta ${progress.done} iš ${progress.count}.`;
}

function changeSkillStatus(id, status) {
  if (!Object.hasOwn(skillStatuses, status)) return;
  const skill = skills.find((item) => item.id === id);
  if (!skill) return;
  skill.status = status;
  saveSkills();
  renderSkills(id);
  updateProgress(true);
}

document.querySelector('#reset-progress').addEventListener('click', () => {
  skills = initialSkills.map((skill) => ({ ...skill }));
  saveSkills();
  renderSkills();
  updateProgress(true);
});

restoreSkills();
renderSkills();
updateProgress();
validateFeedback();
