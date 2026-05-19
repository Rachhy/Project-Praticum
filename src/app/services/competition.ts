import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Constant } from '../Constant/constand';
import { CompetitionModel, Project } from '../model/competition.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CompetitionService {

  constructor(private http: HttpClient) {}

  getCompetitions(): Observable<CompetitionModel[]> {
    return this.http.get<CompetitionModel[]>(Constant.API_URL + 'competition');
  }

  getCompetitionsById(id: number): Observable<CompetitionModel> {
    return this.http.get<CompetitionModel>(Constant.API_URL + 'competition/' + id);
  }

  createCompetition(obj: CompetitionModel): Observable<CompetitionModel> {
    return this.http.post<CompetitionModel>(Constant.API_URL + 'competition', obj);
  }

  updateCompetition(id: string, obj: CompetitionModel): Observable<CompetitionModel> {
    return this.http.put<CompetitionModel>(Constant.API_URL + 'competition/' + id, obj);
  }

  deleteCompetition(id: string): Observable<any> {
    return this.http.delete<any>(Constant.API_URL + 'competition/' + id);
  }

  createProject(obj: Project): Observable<any> {
    return this.http.post<any>(Constant.API_URL + 'competition', obj);
  }

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(Constant.API_URL + 'users');
  }
}
