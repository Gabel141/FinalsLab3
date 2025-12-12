import { Component, signal } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore'; 
import { Observable } from 'rxjs'; 

@Component({
  selector: 'app-incident-report',
  imports: [CommonModule, FormsModule],
  templateUrl: './incident-report.html',
  styleUrl: './incident-report.css',
})
export class IncidentReport {
  title = signal('Disaster Incidents'); 
  date = signal(''); 
  location = signal(''); 
  incidentType = signal(''); 
  damageLevel = signal(''); 
  remarks = signal(''); 
  incidents: any[] = []; 

  constructor(private firestore: Firestore) { 
  const disasterCollection = collection(this.firestore, 'disaster_incidents'); collectionData(disasterCollection, { idField: 'id' }) 
  .subscribe(data => { 
  this.incidents = data; // Assign to array so Angular detects changes }); 
  });
  }

  addIncident() { 
    const date = this.date(); 
    const location = this.location(); 
    const type = this.incidentType(); 
    const level = this.damageLevel(); 
    const remarks = this.remarks(); 

    if (date && location && type && level && remarks) { 
    const disasterCollection = collection(this.firestore, 'disaster_incidents');  addDoc(disasterCollection, { date, location, type, level, remarks });   
    this.date.set(''); 
    this.location.set(''); 
    this.incidentType.set('');
    this.damageLevel.set(''); 
    this.remarks.set(''); 
  } 
  }

  deleteIncident(id: string) { 
  const disasterDoc = doc(this.firestore, `disaster_incidents/${id}`); 
  deleteDoc(disasterDoc); 
  } 
  updateIncident(id: string, newDate: string, newLoc: string, newType: string, newLevel: string, newRemarks: string) { 
  const disasterDoc = doc(this.firestore, `disaster_incidents/${id}`); 
  updateDoc(disasterDoc, { date: newDate, location: newLoc, type: newType, level: newLevel, remarks: newRemarks }); 
  } 


}
