import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { BuildsData, Build } from '../builds-data';

@Component({
  imports: [],
  selector: 'app-builds-list',
  styleUrl: './builds-list.css',
  templateUrl: './builds-list.html',
})
export class BuildsList implements OnInit {
  private buildsData = inject(BuildsData);
  private cdr = inject(ChangeDetectorRef);
  builds: Build[] = [];
  error_msg = '';

  ngOnInit() {
    this.loadBuilds();
  }

  private async loadBuilds() {
    try {
      this.builds = await this.buildsData.getBuilds();
      this.cdr.detectChanges();
    } catch (error) {
      this.error_msg = 'Could not load builds';
      this.cdr.detectChanges();
    }
  }
}
