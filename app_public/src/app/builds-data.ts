import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export class Build {
  _id!: string;
  carTitle!: string;
  owner!: string;
  imageUrl!: string;
  category!: string;
  modifications!: string[];
}

@Service()
export class BuildsData {
  private http = inject(HttpClient);
  private apiBaseUrl = '/api';

  public async getBuilds(): Promise<Build[]> {
    const url = this.apiBaseUrl + '/builds';
    return firstValueFrom(this.http.get<Build[]>(url));
  }
}
