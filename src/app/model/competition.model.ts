export class CompetitionModel {
    id: string; // Changed from number to string to match MockAPI
    title: string;
    description: string;
    startDate: string;
    endDate: string;
    status: string;

    constructor() {
        this.id = '0'; // Changed to a string '0'
        this.title = '';
        this.description = '';
        this.startDate = '';
        this.endDate = '';
        this.status = 'New';
    }
}

export interface TeamMember {
    name: string;
    email: string;
}

export class Project{
    submissionId: number;
    competitionId: number;
    userId: number;
    projectTitle: string;
    description: string;
    githubLink: string;
    submissionDate: string;
    status: string;
    rank: number;
    teamMembers: TeamMember[];
    type: string;

    constructor(){
    this.submissionId = 0;
    this.competitionId = 0;
    this.userId = 0;
    this.projectTitle = '';
    this.description = '';
    this.githubLink= '';
    this.submissionDate = '';
    this.status = 'Submitted';
    this.rank= 0;
    this.teamMembers = [];
    this.type = 'submitted_project';
    }
}