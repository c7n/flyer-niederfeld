// Eigener Server: Abgleich über dieselbe Adresse, von der die App geladen wurde
self.FLYER_BROKER = (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/mqtt';
self.FLYER_ROOM = 'homelab';
