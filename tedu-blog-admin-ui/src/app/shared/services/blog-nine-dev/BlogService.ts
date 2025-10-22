import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ResponseData } from '../../type-nine-dev/reponseData';
import { UserModel } from '../../models/user.model';

@Injectable({providedIn:"root"})
export class BlogService {
    constructor(private http: HttpClient) {

    }

    getBlogs(): Observable<ResponseData<UserModel[]>> {
        return this.http.get<any>(''); // return http
    }
}