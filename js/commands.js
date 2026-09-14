const COMMANDS = [
  { command: 'c!help', category: 'general', tier: 'Basic', description: 'Show all of EeveeNamer commands.' },
  { command: 'c!help info', category: 'info', tier: 'Basic', description: 'Show detailed commands information.' },
  { command: 'c!ping', category: 'general', tier: 'Basic', description: 'Check EeveeNamer Discord API latency.' },
  { command: 'c!coverage', category: 'general', tier: 'Basic', description: 'Check the server’s current Pokémon ping coverage.' },
  { command: 'c!afk', category: 'shiny', tier: 'Basic', description: 'Toggle your shiny-hunt and collection AFK status.' },
  { command: 'c!tags <pokemon>', category: 'shiny', tier: 'Basic', description: 'See current servers collection list for that specific Pokémon.' },
  { command: 'c!sr <pokemon>', category: 'shiny', tier: 'Basic', description: 'Check specific Pokémon\'s spawnrate.' },
  { command: 'c!dex', category: 'collection', tier: 'Basic', description: 'Extract from Pokedex embed the list of pokemon u need next spawn.' },
  { command: 'c!feedback', category: 'general', tier: 'Basic', description: 'Send a feedback to owner.' },
  { command: 'c!report', category: 'general', tier: 'Basic', description: 'Report a bug.' },
  { command: 'c!extract', category: 'general', tier: 'Basic', description: 'Extract pokemon ids from embed.' },
  { command: 'c!dchelp', category: 'general', tier: 'Basic', description: 'Steps to use daycare features.' },

  { command: 'c!sh <pokemon>', category: 'shiny', tier: 'Basic', description: 'Set your shiny hunt target.' },
  { command: 'c!sh clear', category: 'shiny', tier: 'Basic', description: 'Clear your current shiny hunt.' },
  { command: 'c!lock', category: 'shiny', tier: 'Basic', description: 'Locks a channel from PokeTwo.' },
  { command: 'c!unlock', category: 'shiny', tier: 'Basic', description: 'Unlocks a locked channel.' },
  { command: 'c!setlocktimer', category: 'shiny', tier: 'Basic', description: 'Sets sh lock timer duration.' },
  { command: 'c!shtimer', category: 'shiny', tier: 'Basic', description: 'Sets shiny catch timer.' },

  { command: 'c!cl add <pokemon/category>', category: 'collection', tier: 'Basic', description: 'Add one or more Pokémon or supported categories to your collection targets.' },
  { command: 'c!cl remove <pokemon/category>', category: 'collection', tier: 'Basic', description: 'Remove Pokémon or categories from your collection targets.' },
  { command: 'c!cl list', category: 'collection', tier: 'Basic', description: 'View your current collection list.' },
  { command: 'c!cl clear', category: 'collection', tier: 'Basic', description: 'Clear your collection list.' },

  { command: 'c!tp add <type, type>', category: 'premium', tier: 'Premium', description: 'Add Pokémon type pings, such as fire or water.' },
  { command: 'c!tp remove <type>', category: 'premium', tier: 'Premium', description: 'Remove a Pokémon type ping.' },
  { command: 'c!tp list', category: 'premium', tier: 'Premium', description: 'View your current type pings.' },
  { command: 'c!tp clear', category: 'premium', tier: 'Premium', description: 'Clear all of your type pings.' },
  { command: 'c!qp add <region, region>', category: 'premium', tier: 'Premium', description: 'Add Pokémon region pings, such as Kanto or Paldea.' },
  { command: 'c!qp remove <region>', category: 'premium', tier: 'Premium', description: 'Remove a Pokémon region ping.' },
  { command: 'c!qp list', category: 'premium', tier: 'Premium', description: 'View your current region pings.' },
  { command: 'c!qp clear', category: 'premium', tier: 'Premium', description: 'Clear all of your region pings.' },

  { command: 'c!setstaffrole @role', category: 'staff', tier: 'Basic', description: 'Set the role EeveeNamer treats as server staff.' },
  { command: 'c!setrarerole @role', category: 'staff', tier: 'Basic', description: 'Set the role used for rare Pokémon notifications.' },
  { command: 'c!setregionalrole @role', category: 'staff', tier: 'Basic', description: 'Set the role used for regional Pokémon notifications.' },
  { command: 'c!setgmaxrole @role', category: 'staff', tier: 'Basic', description: 'Set the role used for Gigantamax notifications.' },
  { command: 'c!seteevosrole @role', category: 'staff', tier: 'Basic', description: 'Set the role used for Eevee and Eeveelution notifications.' },
  { command: 'c!setparadoxrole @role', category: 'staff', tier: 'Basic', description: 'Set the role used for Paradox Pokémon notifications.' },
  { command: 'c!setstarboardchannel', category: 'staff', tier: 'Basic', description: 'Set the current channel as the starboard channel.' },
  { command: 'c!pingconfig', category: 'staff', tier: 'Basic', description: 'View server\'s ping settings.' },
  { command: 'c!exclude', category: 'staff', tier: 'Basic', description: 'Exclude the current channel from receiving spawn pings.' },
  { command: 'c!tier', category: 'general', tier: 'Basic', description: 'Check server\'s inc allowance.' },

  { command: 'c!gmax <pokemon>', category: 'staff', tier: 'Basic', description: 'Manage the server’s Gigantamax Pokémon category.' },
  { command: 'c!eevos <pokemon>', category: 'staff', tier: 'Basic', description: 'Manage the server’s Eevee / Eeveelution Pokémon category.' },
  { command: 'c!paradox <pokemon>', category: 'staff', tier: 'Basic', description: 'Manage the server’s Paradox Pokémon category.' },

  { command: 'c!gmax', category: 'general', tier: 'Basic', description: 'View the server’s Gigantamax Pokémon category.' },
  { command: 'c!eevos', category: 'general', tier: 'Basic', description: 'View the server’s Eevee / Eeveelution Pokémon category.' },
  { command: 'c!paradox', category: 'general', tier: 'Basic', description: 'View the server’s Paradox Pokémon category.' },
  
  { command: 'c!resetpings @user', category: 'staff', tier: 'Basic', description: 'Clear one user’s shiny hunt, collection, type, and region pings.' },
  { command: 'c!resetallpings', category: 'staff', tier: 'Basic', description: 'Clear all user ping preferences in the server.' },
  { command: 'c!setmaxcol <number>', category: 'staff', tier: 'Basic', description: 'Set the maximum number of collection targets allowed per user.' },
  { command: 'c!setmaxcoverage <number>', category: 'staff', tier: 'Basic', description: 'Set the server’s maximum Pokémon coverage percentage.' },
  { command: 'c!reset tp', category: 'staff', tier: 'Premium', description: 'Clear all type pings in the server.' },
  { command: 'c!reset qp', category: 'staff', tier: 'Premium', description: 'Clear all region pings in the server.' },
  { command: 'c!toggletp on/off', category: 'staff', tier: 'Premium', description: 'Enable or disable type pings for the server.' },
  { command: 'c!toggleqp on/off', category: 'staff', tier: 'Premium', description: 'Enable or disable region pings for the server.' },

  { command: 'c!r add <pokemon, pokemon> @user', category: 'reserve', tier: 'Premium', description: 'Add reserve pings for a user.' },
  { command: 'c!r remove <pokemon, pokemon>', category: 'reserve', tier: 'Premium', description: 'Remove reserve Pokémon.' },
  { command: 'c!r clear', category: 'reserve', tier: 'Premium', description: 'Clear reserve pings.' },
  { command: 'c!r list', category: 'reserve', tier: 'Premium', description: 'List the server’s reserve pings.' },
  { command: 'c!r bulkadd', category: 'reserve', tier: 'Premium', description: 'Bulk add reserve targets for multiple users.' },
  { command: 'c!r bulkedit', category: 'reserve', tier: 'Premium', description: 'Bulk edit reserve targets for multiple users.' },
];

const grid = document.getElementById('commandGrid');
const search = document.getElementById('commandSearch');
const filters = document.querySelectorAll('[data-command-filter]');
const count = document.getElementById('commandCount');
const empty = document.getElementById('commandEmpty');
let activeFilter = 'all';

function prettyCategory(category) {
  const labels = {
    general: 'General', shiny: 'Shiny Hunt', collection: 'Collection', pings: 'Pings', premium: 'Type & Region', staff: 'Staff', reserve: 'Reserve'
  };
  return labels[category] || category;
}

function renderCommands() {
  if (!grid) return;
  const query = (search?.value || '').trim().toLowerCase();
  const filtered = COMMANDS.filter((item) => {
    const matchesFilter = activeFilter === 'all' || item.category === activeFilter;
    const haystack = `${item.command} ${item.description} ${item.category} ${item.tier}`.toLowerCase();
    return matchesFilter && (!query || haystack.includes(query));
  });

  grid.innerHTML = filtered.map((item) => `
    <article class="command-card reveal visible" data-command="${item.command.replace(/"/g, '&quot;')}">
      <div class="command-card-top">
        <span class="command-category">${prettyCategory(item.category)}</span>
        <span class="command-tier ${item.tier === 'Premium' ? 'premium' : ''}">${item.tier}</span>
      </div>
      <code>${item.command.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>
      <p>${item.description}</p>
      <button class="copy-command" type="button" aria-label="Copy ${item.command.replace(/"/g, '&quot;')}">Copy</button>
    </article>
  `).join('');

  if (count) count.textContent = `${filtered.length} command${filtered.length === 1 ? '' : 's'}`;
  if (empty) empty.hidden = filtered.length !== 0;

  grid.querySelectorAll('.copy-command').forEach((button) => {
    button.addEventListener('click', async () => {
      const card = button.closest('.command-card');
      const value = card?.dataset.command || '';
      try {
        await navigator.clipboard.writeText(value);
        const original = button.textContent;
        button.textContent = '✓ Copied';
        button.classList.add('copied');
        setTimeout(() => {
          button.textContent = original;
          button.classList.remove('copied');
        }, 1200);
      } catch {
        button.textContent = 'Copy failed';
        setTimeout(() => { button.textContent = 'Copy'; }, 1200);
      }
    });
  });
}

filters.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.commandFilter;
    filters.forEach((filter) => filter.classList.toggle('active', filter === button));
    renderCommands();
  });
});

search?.addEventListener('input', renderCommands);
renderCommands();
