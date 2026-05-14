import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  IonBadge,
  IonButton,
  IonContent,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowForward,
  briefcase,
  codeSlash,
  downloadOutline,
  layers,
  locationOutline,
  logoAngular,
  mailOutline,
  school,
} from 'ionicons/icons';

type SkillGroup = {
  title: string;
  skills: string[];
};

type ExperiencePoint = {
  metric?: string;
  text: string;
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonBadge, IonButton, IonContent, IonIcon],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  readonly email = 'lazylezendwindows@gmail.com';

  readonly skillGroups: SkillGroup[] = [
    {
      title: 'Frontend',
      skills: ['Angular 16', 'Vue.js', 'React.js', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Sass'],
    },
    {
      title: 'UI & Integration',
      skills: ['Responsive Design', 'Bootstrap', 'NgBootstrap', 'RxJS', 'REST APIs', 'HTTP Client', 'Route Guards'],
    },
    {
      title: 'Tools',
      skills: ['Git', 'GitLab', 'npm', 'Webpack', 'Chrome DevTools', 'Figma', 'VS Code'],
    },
    {
      title: 'Backend Exposure',
      skills: ['C#', 'ASP.NET MVC Core', '.NET Core API', 'Entity Framework', 'SQL Server'],
    },
  ];

  readonly experience: ExperiencePoint[] = [
    {
      metric: '20%',
      text: 'Improved application performance while building responsive Angular and Vue.js interfaces.',
    },
    {
      text: 'Integrated RESTful APIs for real-time data updates and smooth client-server data flow.',
    },
    {
      text: 'Collaborated with designers and backend developers to deliver intuitive user interfaces.',
    },
    {
      text: 'Implemented lazy loading, route guards, testing, debugging, branching, and pull-request workflows.',
    },
  ];

  readonly competencies = [
    'Agile and Scrum collaboration',
    'Cross-browser compatibility',
    'Troubleshooting and debugging',
    'Clear communication',
    'Adaptability and continuous learning',
  ];

  constructor() {
    addIcons({
      arrowForward,
      briefcase,
      codeSlash,
      downloadOutline,
      layers,
      locationOutline,
      logoAngular,
      mailOutline,
      school,
    });
  }
}
