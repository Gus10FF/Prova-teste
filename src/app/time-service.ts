import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Time } from "./time"

@Injectable({
  providedIn: "root",
})
export class TimeService {
  apiUrl = "http://localhost:3000/times";

  constructor(private http: HttpClient) {}

  getAllTimes(): Observable<Time[]> {
    return this.http.get<Time[]>(this.apiUrl);
  }

  save(time: Time): Observable<Time>{
    return this.http.post<Time>(this.apiUrl, time);
  }

  // HTTP DELETE: http://localhost:3000/times/6
  delete(time: Time): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${time.id}`);
 }

 update(time: Time): Observable<Time>{
    return this.http.put<Time>(`${this.apiUrl}/${time.id}`, time);
 }
}
