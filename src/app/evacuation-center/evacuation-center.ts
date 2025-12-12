import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
import { Observable } from 'rxjs';
@Component({
selector: 'app-evacuation-centers',
imports: [CommonModule, FormsModule],
templateUrl: './evacuation-center.html',
styleUrl: './evacuation-center.css',
})
export class EvacuationCenter {
title = signal('Evacuation Centers');
centerName = signal('');
barangay = signal('');
capacity = signal<number | null>(null);
currentPopulation = signal<number | null>(null);
status = signal('');
centers: any[] = [];
constructor(private firestore: Firestore) {
const centerCollection = collection(this.firestore, 'evacuation_centers');
collectionData(centerCollection, { idField: 'id' })
.subscribe(data => {
this.centers = data; // Assign to array so Angular detects changes
});
}
addEvacCenter() {
const name = this.centerName();
const barangay = this.barangay();
const capacity = this.capacity();
const pop = this.currentPopulation();
const status = this.status();
if (name && barangay && capacity && pop && status) {
const centerCollection = collection(this.firestore, 'evacuation_centers');
addDoc(centerCollection, { name, barangay, capacity, pop, status });
this.centerName.set('');
this.barangay.set('');
this.capacity.set(null);

this.currentPopulation.set(null);
this.status.set('');
}
}
deleteEvacCenter(id: string) {
const centerDoc = doc(this.firestore, `evacuation_centers/${id}`);
deleteDoc(centerDoc);
}
updateEvacCenter(id: string, newName: string, newBarang: string, newCap: Number, newPop:
Number, newStatus: string) {
const centerDoc = doc(this.firestore, `evacuation_centers/${id}`);
updateDoc(centerDoc, { name: newName, barangay: newBarang, capacity: newCap, pop: newPop,
status: newStatus });
}
}