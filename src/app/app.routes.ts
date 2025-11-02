import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Portfolio } from './portfolio/portfolio';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
{ path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'Home Page' },
  { path: 'about', component: About, title: 'About Page' },
  { path: 'contact', component: Contact, title: 'Contact Page' },
  { path: 'portfolio', component: Portfolio, title: 'Portfolio Page' },
  { path: '**', component: NotFound, title: 'Not Found!' }
];
