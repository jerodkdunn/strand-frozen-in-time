// which roof each building draws, for tools/lidar.py
import fs from'fs';import{styleOf}from'../src/facade.js';import{rng}from'../src/builder.js';
const c=JSON.parse(fs.readFileSync('data/core.base.json')),o={};for(const b of c.b)o[b.i]=b.hero?null:styleOf(b.s,rng(b.i+17))?.roof;fs.writeFileSync('data/lidar/kinds.json',JSON.stringify(o));
