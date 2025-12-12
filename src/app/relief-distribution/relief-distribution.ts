import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
import { Observable } from 'rxjs';
@Component({
selector: 'app-relief-distribution',
imports: [CommonModule, FormsModule],
templateUrl: './relief-distribution.html',
styleUrl: './relief-distribution.css',
})
export class ReliefDistribution {
title = signal('Relief Distributions');
date = signal('');
barangay = signal('');
numberOfFamilies = signal<number | null>(null);
reliefItems = signal('');
distributedBy = signal('');
dists: any[] = []
constructor(private firestore: Firestore) {
const distributionCollection = collection(this.firestore, 'relief_distribution');
collectionData(distributionCollection, { idField: 'id' })
.subscribe(data => {
this.dists = data; // Assign to array so Angular detects changes
});
}
addDist() {
const date = this.date();
const barangay = this.barangay();
const families = this.numberOfFamilies();
const items = this.reliefItems();
const distributor = this.distributedBy();
if (date && barangay && families && items && distributor) {
const distributionCollection = collection(this.firestore, 'relief_distribution');
addDoc(distributionCollection, { date, barangay, families, items, distributor });
this.date.set('');
this.barangay.set('');
this.numberOfFamilies.set(null);
this.reliefItems.set('');
this.distributedBy.set('');
}

}
deleteDist(id: string) {
const distributionDoc = doc(this.firestore, `relief_distribution/${id}`);
deleteDoc(distributionDoc);
}
updateDist(id: string, newDate: string, newBarang: string, newFams: number, newItems:
string, newDist: string) {
const distributionDoc = doc(this.firestore, `relief_distribution/${id}`);
updateDoc(distributionDoc, { date: newDate, barangay: newBarang, families: newFams, items:
newItems, distributor: newDist });
}

}