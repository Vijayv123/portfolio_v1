// Font Awesome icons, imported one by one. Importing the whole set downloads 1.5 MB while developing.
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons/faWhatsapp';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons/faLinkedinIn';
import { faGithub } from '@fortawesome/free-brands-svg-icons/faGithub';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons/faEnvelope';
import { faCopy } from '@fortawesome/free-solid-svg-icons/faCopy';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons/faArrowUp';
import { faXmark } from '@fortawesome/free-solid-svg-icons/faXmark';
import { faInstagram } from '@fortawesome/free-brands-svg-icons/faInstagram';
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons/faGraduationCap';
import { faUtensils } from '@fortawesome/free-solid-svg-icons/faUtensils';
import { faMicrophone } from '@fortawesome/free-solid-svg-icons/faMicrophone';
import { faCalendarCheck } from '@fortawesome/free-solid-svg-icons/faCalendarCheck';
import { faCoins } from '@fortawesome/free-solid-svg-icons/faCoins';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons/faPaperPlane';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight';
import { faCode } from '@fortawesome/free-solid-svg-icons/faCode';
import { faLayerGroup } from '@fortawesome/free-solid-svg-icons/faLayerGroup';
import { faRocket } from '@fortawesome/free-solid-svg-icons/faRocket';
import { faLaptop } from '@fortawesome/free-solid-svg-icons/faLaptop';
import { faChartSimple } from '@fortawesome/free-solid-svg-icons/faChartSimple';
import { faBars } from '@fortawesome/free-solid-svg-icons/faBars';
import { faHtml5 } from '@fortawesome/free-brands-svg-icons/faHtml5';
import { faCss3Alt } from '@fortawesome/free-brands-svg-icons/faCss3Alt';
import { faSquareJs } from '@fortawesome/free-brands-svg-icons/faSquareJs';
import { faReact } from '@fortawesome/free-brands-svg-icons/faReact';
import { faNodeJs } from '@fortawesome/free-brands-svg-icons/faNodeJs';
import { faWordpress } from '@fortawesome/free-brands-svg-icons/faWordpress';
import { faDatabase } from '@fortawesome/free-solid-svg-icons/faDatabase';
import { faWandMagicSparkles } from '@fortawesome/free-solid-svg-icons/faWandMagicSparkles';
import { faBootstrap } from '@fortawesome/free-brands-svg-icons/faBootstrap';
import { faGitAlt } from '@fortawesome/free-brands-svg-icons/faGitAlt';
import { faLinux } from '@fortawesome/free-brands-svg-icons/faLinux';
import { faWind } from '@fortawesome/free-solid-svg-icons/faWind';
import { faPlug } from '@fortawesome/free-solid-svg-icons/faPlug';
import { faTable } from '@fortawesome/free-solid-svg-icons/faTable';
import { faMobileScreen } from '@fortawesome/free-solid-svg-icons/faMobileScreen';
import { faBolt } from '@fortawesome/free-solid-svg-icons/faBolt';
import { faServer } from '@fortawesome/free-solid-svg-icons/faServer';
import { faGears } from '@fortawesome/free-solid-svg-icons/faGears';

const set = { whatsapp: faWhatsapp, linkedin: faLinkedinIn, github: faGithub, email: faEnvelope, copy: faCopy, up: faArrowUp, close: faXmark,
  instagram: faInstagram, school: faGraduationCap, restaurant: faUtensils, microphone: faMicrophone, calendar: faCalendarCheck, coins: faCoins, send: faPaperPlane, arrow: faArrowRight, code: faCode, layers: faLayerGroup, rocket: faRocket, laptop: faLaptop, chart: faChartSimple, menu: faBars,
  html: faHtml5, css: faCss3Alt, javascript: faSquareJs, react: faReact, node: faNodeJs, wordpress: faWordpress, database: faDatabase, ai: faWandMagicSparkles,
  bootstrap: faBootstrap, git: faGitAlt, linux: faLinux, wind: faWind, plug: faPlug, table: faTable, mobile: faMobileScreen, bolt: faBolt, server: faServer, gears: faGears,
};

export function icon(name) {
  const [w, h, , , path] = set[name].icon;
  return `<svg class="icon" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${path}"/></svg>`;
}
