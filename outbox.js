'use strict';// Compatibility adapter only; no durable outbox in guest demo.
const FMOutbox={async init(){},async put(){return 'temporary'},remove(){},async first(){return null}};