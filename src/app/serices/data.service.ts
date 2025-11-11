import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';
import { Subject, throwError, interval, Subscription } from 'rxjs';

function _window(): any {
  // return the global native browser window object
  return window;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {

  isLoading = new Subject<boolean>();
  timeSlots = ['08:15 AM','09:45 AM','10:00 AM','11:30 AM','01:15 PM','02:15 PM','03:45 PM','04:00 PM','05:30 PM','05:45 PM','07:15 PM','08:00 PM','09:30 PM'];
  isAlertBox = new Subject<string>()
  AlertBoxMessage = new Subject<object>()
  progressBarDuration: number = 5000;
  progressBarWidth: number = 100;
  progressBarSubscription: Subscription | null = null;

  confirmResolve: ((value: boolean) => void) | null = null;

  constructor(
    private _http: HttpClient,
    ) {}

  localUrl: string = 'http://localhost:8000/api/v1';
  ServerUrl: string = 'http://localhost:8000/api/v1';

  apiUrl: string = (window.location.hostname == 'localhost' ? this.localUrl : this.ServerUrl);


  _response(response: any, status: number) {

    if (status !== 200 && status !== 201 && status !== 202 && status !== 204) {

      switch (status) {
      case 404: {
        throw new Error(`Not Found: ${response}`);
      }
      case 403: {
        throw new Error(`Access Denied: ${response}`);
      }
      case 500: {
        throw new Error(`${response}`);
      }
      default: {
        throw new Error(`Network Error: Make sure you have an active internet connection.`);
      }
      }
    }
    return response
  }

  _handleError(error: any) {
    console.log(error)
    console.log(error.error)
    
    let errorMessage = '';
    let errorTitle = 'Oops!!';
    
    if (error.error instanceof ErrorEvent) {
      
      errorMessage = `${error.error}`;
      
    } else if (error instanceof HttpErrorResponse) {
      
      // Check if error has validation errors (like your email example)
      if (error.error && typeof error.error === 'object') {
        const errors = error.error;
        const errorMessages = [];
        
        // Extract all field errors
        for (const field in errors) {
          if (errors[field] && Array.isArray(errors[field])) {
            errorMessages.push(`${field}: ${errors[field].join(', ')}`);
          } else if (errors[field]) {
            errorMessages.push(`${field}: ${errors[field]}`);
          }
        }
        
        if (errorMessages.length > 0) {
          errorTitle = 'Validation Error';
          errorMessage = errorMessages.join('\n');
        } else {
          errorTitle = 'Network Error!!';
          errorMessage = 'Network Error: Make sure you have an active internet connection.'
        }
      } else {
        errorTitle = 'Network Error!!';
        errorMessage = 'Network Error: Make sure you have an active internet connection.'
      }
      
    } else {

      errorMessage = error

    }

    this.ShowAlert(errorTitle, errorMessage, 'ErrorNotify')

    return errorMessage;
  }

  // private getServerErrorMessage(error: HttpErrorResponse): string {
  //   console.log(error.error)
  // }

  // __post(url: string, data: any) {

  //   // console.log(this.apiUrl)

  //   return this._http.post(`${this.apiUrl}${url}`, data, { headers: this._getHeaders(), observe: 'response' })
  //     .pipe(
  //       map((response: any) => {
  //         console.log('Status code:', response.status); // Get status code here
  //         return this._response(response.body, response.status)
  //       }),
  //       catchError((error: any) => {
  //         console.log('Error status code:', error.status); // Get error status code here
  //         this.isLoading.next(false)
  //         return throwError(this._handleError(error))

  //       })
  //     )
  // }

  __post(url: string, data: any) {
    const lower = (url || '').toLowerCase();

    // Auth endpoints need cookies (refresh) to be sent/received
    const needsCredentials =
      lower.includes('auth') ||
      lower.includes('login') ||
      lower.includes('logout') ||
      lower.includes('refresh') ||
      lower.includes('checkauth');

    // Only add Authorization header if a real token exists
    const token = this.getToken();
    const headers = token ? this._getHeaders() : new HttpHeaders();

    const options: any = {
      headers,
      observe: 'response' as const
    };
    if (needsCredentials) {
      options.withCredentials = true;
    }

    return this._http.post(`${this.apiUrl}${url}`, data, options).pipe(
      map((response: any) => {
        // status-aware success handling (unchanged)
        return this._response(response.body, response.status);
      }),
      catchError((error: any) => {
        this.isLoading.next(false);
        return throwError(this._handleError(error));
      })
    );
  }

  __patch(url: string, data: any) {

    // console.log(this.apiUrl)

    return this._http.patch(`${this.apiUrl}${url}`, data, { headers: this._getHeaders(), observe: 'response' })
      .pipe(
        map((response: any) => {
          console.log('Status code:', response.status); // Get status code here
          return this._response(response.body, response.status)
        }),
        catchError((error: any) => {
          console.log('Error status code:', error.status); // Get error status code here
          this.isLoading.next(false)
          return throwError(this._handleError(error))

        })
      )
  }

  __delete(url: string, data: any) {

    // console.log(this.apiUrl)

    return this._http.delete(`${this.apiUrl}${url}`, { headers: this._getHeaders(), observe: 'response' })
      .pipe(
        map((response: any) => {
          console.log('Status code:', response.status); // Get status code here
          return this._response(response.body, response.status)
        }),
        catchError((error: any) => {
          console.log('Error status code:', error.status); // Get error status code here
          this.isLoading.next(false)
          return throwError(this._handleError(error))

        })
      )
  }

  __get(url: string, data: any) {

    // console.log(this.apiUrl)

    return this._http.get<any>(`${this.apiUrl}${url}`, { headers: this._getHeaders() })
      .pipe(
        map((response: any) => {
          return response
        }),
        catchError((error: any) => {
          // console.log(error)
          this.isLoading.next(false)
          return throwError(this._handleError(error))

        })
      )
  }

  getToken() {
    return localStorage.getItem('__Milankumar13__Prof__');
  }

  _getHeaders() {
    const token = this.getToken();
    const headers: any = {};
    if (token) headers['Authorization'] = `Bearer ${token}`; // <-- add Bearer
    return new HttpHeaders(headers);
  }

  get nativeWindow(): any {
    return _window();
  }

  checkIsMobileDevice() {
    if (navigator.userAgent.match(/Android/i)
      || navigator.userAgent.match(/webOS/i)
      || navigator.userAgent.match(/iPhone/i)
      || navigator.userAgent.match(/iPad/i)
      || navigator.userAgent.match(/iPod/i)
      || navigator.userAgent.match(/BlackBerry/i)
      || navigator.userAgent.match(/Windows Phone/i)) {
      return true
      // this.deviceType = 'Mobile' 
    } else {
      return false
      // this.deviceType = 'Desktop' 
    }
  }

  _closeModel(close: any) {
    var element: HTMLElement = document.getElementById(close) as HTMLElement;
    if(element) {
      element.click();
    }
  }

  ShowAlert(title = '', message = '', type = 'BasicAlert', isSticky = false) {
    //show box msg
    this.isAlertBox.next('')
    this.AlertBoxMessage.next({ title: title, message: message })
    this.isAlertBox.next(type)
    this.progressBarWidth = 100
    this.stopProgressBar()
    this.startProgressBar()
  }

  ShowConfirm(title = '', message = '', type = 'BasicAlert', isSticky = false): Promise<boolean> | void {
    this.isAlertBox.next('');
    this.AlertBoxMessage.next({ title, message });
  
    if (type === 'ConfirmAlert') {
      return new Promise<boolean>((resolve) => {
        this.confirmResolve = resolve;
        this.isAlertBox.next('ConfirmAlert');
      });
    }
  
    this.isAlertBox.next(type);
    this.progressBarWidth = 100;
    this.stopProgressBar();
    this.startProgressBar();
  }

  startProgressBar() {
    // console.log(this.progressBarWidth)
    this.progressBarSubscription = interval(50).subscribe(() => {
      if (this.progressBarWidth > 0) {
        this.progressBarWidth -= 100 / (this.progressBarDuration / 50);
      } if (this.progressBarWidth <= 0) {
        this.hideAlert()
      }
    });
  }

  stopProgressBar() {
    if (this.progressBarSubscription) {
      this.progressBarSubscription.unsubscribe();
    }
  }
  
  hideAlert() {
    if (this.progressBarSubscription) {
      this.progressBarSubscription.unsubscribe();
    }
    this.isAlertBox.next('')
  }

  setLocalStorage(key: string, value: any) {
    localStorage.setItem(key, value);
  }
  getLocalStorage(key: string) {
    return localStorage.getItem(key);
  }

}
