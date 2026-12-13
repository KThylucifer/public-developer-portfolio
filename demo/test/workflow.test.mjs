import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequest, decide } from '../workflow.mjs';
test('normalizes input and creates pending request',()=>{const r=createRequest('  Review draft  ');assert.equal(r.title,'Review draft');assert.equal(r.status,'pending');assert.ok(r.id)});
test('rejects invalid titles',()=>{for(const title of ['', ' ', null, 'x'.repeat(161)]) assert.throws(()=>createRequest(title))});
test('allows either decision without mutating original',()=>{const r=createRequest('Example');for(const d of ['approved','rejected']) assert.equal(decide(r,d).status,d);assert.equal(r.status,'pending')});
test('rejects invalid and repeated decisions',()=>{const r=createRequest('Example');assert.throws(()=>decide(r,'unknown'));assert.throws(()=>decide(decide(r,'approved'),'rejected'))});
