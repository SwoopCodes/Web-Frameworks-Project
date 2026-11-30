import { Component } from '@angular/core';
import { About } from './about/about';
import { BuildsList } from './builds-list/builds-list';

@Component({
  imports: [About, BuildsList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
