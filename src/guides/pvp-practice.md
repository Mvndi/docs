# PvP Practice

## Commmands and their usage explained verbosely
<sub>[Command list without explanation here](#list-of-commands)</sub>

Upon joining, you will be prompted to join a team. After this, you can use `/pvp join` to switch teams without quitting the game-mode.


When just joining, on death, or when using the command `/pvp kit` while in your spawn area, you'll be able to choose a kit to fight with. Killing or assisting in kills earns you points, which you can spend to choose different [kits](#kits).

To see your stats beyond just the current round, do `/pvp stats`. This will tell you your career lifetime stats: kills, deaths, K/D ratio, and assists.

To spectate you can do `/pvp leave`. This command leaves the team you are in and places you in spectator mode.

At the end of each round, a vote takes place for the next map. **Big** suporters of Mvndi have **big** votes.

At any time you can request to duel someone with the `/duel` commands: `/duel request <player>`. You will then be prompted to choose the class that the duel will be held with. The player you proposed a duel to will be able to accept or deny the request.



<style>
    .pvp-kit {
        display: flex;
        align-items: stretch;
        gap: 1em;
        margin: 1.5em 0;
        padding: 1em;
        border: 1px solid var(--quote-border, #888);
        border-radius: 8px;
        background: var(--bg, transparent);
    }

    .pvp-kit-text {
        flex: 1;
        min-width: 0;
    }

    .pvp-kit-text h3 {
        margin-top: 0;
        padding-bottom: 0.35em;
        border-bottom: 1px solid var(--quote-border, #888);
    }

    .pvp-kit-text ul {
        margin-bottom: 0;
    }

    .pvp-kit-images {
        width: 35%;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        gap: 0.5em;
        justify-content: flex-start;
    }

    .pvp-kit-images img {
        display: block;
        width: 100%;
        height: auto;
        border-radius: 4px;
        cursor: zoom-in;
        transition: opacity 0.15s ease;
    }

    .pvp-kit-images img:hover {
        opacity: 0.85;
    }

    @media (max-width: 600px) {
        .pvp-kit {
            flex-direction: column;
        }

        .pvp-kit-images {
            width: 100%;
        }
    }

    /* Image enlargement dialog */
    .pvp-kit-lightbox {
        border: none;
        padding: 0;
        max-width: 95vw;
        max-height: 95vh;
        background: transparent;
        overflow: visible;
    }

    .pvp-kit-lightbox::backdrop {
        background: rgba(0, 0, 0, 0.85);
    }

    .pvp-kit-lightbox img {
        display: block;
        max-width: 95vw;
        max-height: 90vh;
        width: auto;
        height: auto;
        margin: auto;
        border-radius: 6px;
        cursor: zoom-out;
    }

    .pvp-kit-lightbox figcaption {
        text-align: center;
        color: white;
        margin-top: 0.5em;
    }
</style>

## Kits

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>1. Man at Arms</h3>
        <h4>Cost: 0 points</h4>
        <ul>
            <li>Spathion</li>
            <li>Shield</li>
            <li>Javelin</li>
            <li>Feathered Padded Helm</li>
            <li>Chainmail Chest</li>
            <li>Chainmail Leggings</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/man-at-arms-sword.JPEG" alt="Man at Arms with sword">
        <img src="../assets/guides-misc/pvp-kit-images/man-at-arms-javelin.JPEG" alt="Man at Arms with javelin">
    </div>
</div>

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>2. Bowman</h3>
        <h4>Cost: 0 points</h4>
        <ul>
            <li>Scimitar</li>
            <li>Short Bow</li>
            <li>Standard Arrow ×32</li>
            <li>Starfish Hat</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/bowman.JPEG" alt="Bowman kit">
    </div>
</div>

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>3. Peasant</h3>
        <h4>Cost: 0 points</h4>
        <ul>
            <li>Bludgeon</li>
            <li>Straw hat</li>
            <li>Gambeson Chest</li>
            <li>Gambeson Leggings</li>
            <li>Light Boots</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/peasant.JPEG" alt="Peasant kit">
    </div>
</div>

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>4. Varangian</h3>
        <h4>Cost: 8 points</h4>
        <ul>
            <li>Scimitar</li>
            <li>Shield</li>
            <li>Francisca Axe ×2</li>
            <li>Broad Axe</li>
            <li>Pteruges Conical Helm</li>
            <li>Lamellar Chest</li>
            <li>Lamellar Leggings</li>
            <li>Light Boots</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/varangian-shield.JPEG" alt="Varangian kit with shield">
        <img src="../assets/guides-misc/pvp-kit-images/varangian-axes.JPEG" alt="Varangian kit with axes">
    </div>
</div>

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>5. Comitatus</h3>
        <h4>Cost: 8 points</h4>
        <ul>
            <li>Winged Spear</li>
            <li>Shield</li>
            <li>Javelin</li>
            <li>Spangenhelm</li>
            <li>Lamellar Chest</li>
            <li>Chainmail Leggings</li>
            <li>Light boots</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/comitatus.JPEG" alt="Comitatus kit">
    </div>
</div>

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>6. Landsknecht</h3>
        <h4>Cost: 12 points</h4>
        <ul>
            <li>Zweihander</li>
            <li>Arquebus</li>
            <li>Bullet&Gunpowder ×6</li>
            <li>Starfish Hat</li>
            <li>Cuirass</li>
            <li>Chainmail leggings</li>
            <li>Medium Boots</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/landsknecht-zweihander.JPEG" alt="Landsknecht kit with zweihander">
        <img src="../assets/guides-misc/pvp-kit-images/landsknecht-arquebus.JPEG" alt="Landsknecht kit with arquebus">
    </div>
</div>

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>7. Handgonner</h3>
        <h4>Cost: 12 points</h4>
        <ul>
            <li>Spiked Goedendag</li>
            <li>Handgonne</li>
            <li>Bullet&Gunpowder ×6</li>
            <li>Chain Coif</li>
            <li>Studded Brigandine Chest</li>
            <li>Studded Brigandine Leggings</li>
            <li>Medium Boots</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/handgonner-goedendag.JPEG" alt="Handgonner kit with goedendag">
        <img src="../assets/guides-misc/pvp-kit-images/handgonner-handgonne.JPEG" alt="Handgonner kit with handgonne">
    </div>
</div>

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>8. Crossbowman</h3>
        <h4>Cost: 12 points</h4>
        <ul>
            <li>Light Crossbow</li>
            <li>Standard Bolt ×25</li>
            <li>Falchion</li>
            <li>Pavise Shield</li>
            <li>Barbute</li>
            <li>Gambeson Chest</li>
            <li>Gambeson Leggings</li>
            <li>Light Boots</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/crossbowman-crossbow.JPEG" alt="Crossbowman kit with crossbow">
        <img src="../assets/guides-misc/pvp-kit-images/crossbowman-falchion-pavise.JPEG" alt="Crossbowman kit with falchion and pavise">
    </div>
</div>

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>9. Heavy Knight</h3>
        <h4>Cost: 15 points</h4>
        <ul>
            <li>Fauchard</li>
            <li>Flanged Mace</li>
            <li>Houndskull Bascinet</li>
            <li>Tabard Full Plate Chest</li>
            <li>Full Plate Leggings</li>
            <li>Sabatons</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/knight.JPEG" alt="Heavy Knight kit">
    </div>
</div>

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>10. Mercenary</h3>
        <h4>Cost: 15 points</h4>
        <ul>
            <li>Ornate Shortsword</li>
            <li>Pavise Shield</li>
            <li>Halberd</li>
            <li>War Hammer</li>
            <li>Sallet Helm</li>
            <li>Half Plate Cuirass</li>
            <li>Half Plate Leggings</li>
            <li>Medium Boots</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/mercenary-sword-pavise.JPEG" alt="Mercenary kit with shortsword and pavise">
        <img src="../assets/guides-misc/pvp-kit-images/mercenary-halberd-hammer.JPEG" alt="Mercenary kit with halberd and war hammer">
    </div>
</div>

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>11. Crusader</h3>
        <h4>Cost: 15 points</h4>
        <ul>
            <li>Morning Star</li>
            <li>Long Heater Shield</li>
            <li>Halberd</li>
            <li>Great Helm</li>
            <li>Surcoated Hauberk chest</li>
            <li>Surcoated Hauberk Leggings</li>
            <li>Medium Boots</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/crusader-mace-shield.JPEG" alt="Crusader kit with morning star and shield">
        <img src="../assets/guides-misc/pvp-kit-images/crusader-halberd.JPEG" alt="Crusader kit with halberd">
    </div>
</div>

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>12. Hammerman</h3>
        <h4>Cost: 15 points</h4>
        <ul>
            <li>Falchion</li>
            <li>Pavise Shield</li>
            <li>Crow's beak</li>
            <li>Closed Sallet</li>
            <li>Studded Brigandine Chest</li>
            <li>Studded Brigandine Leggings</li>
            <li>Medium Boots</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/hammerman-falchion-pavise.JPEG" alt="Hammerman kit with falchion and pavise">
        <img src="../assets/guides-misc/pvp-kit-images/hammerman-crowsbeak.JPEG" alt="Hammerman kit with crow's beak">
    </div>
</div>

<div class="pvp-kit">
    <div class="pvp-kit-text">
        <h3>13. Militiaman</h3>
        <h4>Cost: 20 points</h4>
        <ul>
            <li>Francisca Axe</li>
            <li>Billhook</li>
            <li>Arquebus</li>
            <li>Bullets&Gunpowder ×3</li>
            <li>Javelin</li>
            <li>Heater Shield</li>
            <li>Straw hat</li>
            <li>Gambeson Chest</li>
            <li>Gambeson Leggings</li>
            <li>Light Boots</li>
        </ul>
    </div>
    <div class="pvp-kit-images">
        <img src="../assets/guides-misc/pvp-kit-images/militiaman-shield-axe.JPEG" alt="Militiaman kit with shield and axe">
        <img src="../assets/guides-misc/pvp-kit-images/militiaman-bill-javelin.JPEG" alt="Militiaman kit with billhook and javelin">
        <img src="../assets/guides-misc/pvp-kit-images/militiaman-arquebus.JPEG" alt="Militiaman kit with arquebus">
    </div>
</div>



## List of commands

1. `/pvp join` 
2. `/pvp kit`
3. `/pvp stats` 
4. `/pvp leave` 
5. `/duel` and press TAB to see options for requesting, accepting, declining

