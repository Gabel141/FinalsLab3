import { Routes } from '@angular/router';
import { EvacuationCenter } from './evacuation-center/evacuation-center';
import { IncidentReport } from './incident-report/incident-report';
import { ReliefDistribution } from './relief-distribution/relief-distribution';

export const routes: Routes = [

    {path: '', component: IncidentReport},
    {path: 'evac-centers', component: EvacuationCenter},
    {path: 'relief-dist', component: ReliefDistribution}

];
