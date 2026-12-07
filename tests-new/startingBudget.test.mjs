import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newBand,startingBudget,STARTING_GOLD} from '../src/model.mjs';

test('both rule sets start with 500 zk',()=>{
  assert.equal(STARTING_GOLD.dlugobrody,500);
  assert.equal(STARTING_GOLD.krotkobrody,500);
});

test('a recruiting band shows its budget and whether it is over',()=>{
  const b=newBand();
  assert.deepEqual(startingBudget(b,380),{limit:500,over:false});
  assert.deepEqual(startingBudget(b,500),{limit:500,over:false});
  assert.deepEqual(startingBudget(b,505),{limit:500,over:true});
});

test('a band in the campaign has no starting budget',()=>{
  const b=newBand();b.phase='campaign';
  assert.equal(startingBudget(b,900),null);
});
