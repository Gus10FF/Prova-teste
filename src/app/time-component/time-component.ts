import { FormBuilder, FormGroup } from '@angular/forms';
import { Time } from './../time';
import { Component, OnInit, signal } from '@angular/core';
import { TimeService } from '../time-service';

@Component({
  selector: "app-time-component",
  standalone: false,
  templateUrl: "./time-component.html",
  styleUrl: "./time-component.css",
})
export class timeComponent implements OnInit {
  time = signal<Time[]>([]);
  formGroupTime: FormGroup;
  isEditing: boolean = false;

  constructor(private formBuilder: FormBuilder,private timeService: TimeService) {
    this.formGroupTime = formBuilder.group({
      id: [""],
      name: [""],
      trainer: [""],
      stadium: [""],
    });
  }

   ngOnInit(): void {
    this.timeService.getAllTimes().subscribe({
      next: (json) => this.time.set(json),
    });
  }

save(){
    this.timeService.save(this.formGroupTime.value).subscribe(
     {
       next: json => {
          this.time.update(times => [...times, json]);
          this.formGroupTime.reset();
       }
     }
    );
 }

 delete(time: Time) {
    this.timeService.delete(time).subscribe(
      {
        next: () => {
          this.time.update(times => times.filter(t => t.id !== time.id));
        }
      }
    )
  }

    onClickUpdate(time: Time) {
     this.formGroupTime.setValue(time);
     this.isEditing = true;
  }

   update() {
     this.timeService.update(this.formGroupTime.value).subscribe(
        {
          next: json => {
            this.time.update(times => times.map(t => t.id === json.id ? json : t));
            this.isEditing = false;
            this.formGroupTime.reset();
          }
        }
      )
  }
}
