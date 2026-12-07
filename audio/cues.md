# Alan Magee - soundtrack cue sheet

All sound is original: synthesized in numpy/scipy by `sfx_gen.py` / `instruments.py`, placed by `sfx.py` / `music.py`, mixed by `mix.py`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch).

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 2,761,340 samples = 57.528 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems at mix gain (they sum to the mix before the master limiter) |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 2.4 LU, max momentary -8.9 LUFS, max short-term -12.1 LUFS
- Stems: voice -13.9 LUFS, music -24.9 LUFS, sfx -31.0 LUFS (voice gain +6.64 dB, same gain on every stem)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 4.61 dB, active (>0.1 dB) on 15.22 % of samples, >0.5 dB on 7.08 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.1 LUFS
  Loudness range:
    LRA:         2.5 LU
    Threshold: -34.1 LUFS
    LRA low:   -15.3 LUFS
    LRA high:  -12.9 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section (shots) | time s | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| hook | 0.00-4.20 | -13.0 | -22.7 | -43.5 | -22.7 | 9.7 | 9.6 | 5.2 |
| setting | 4.20-13.50 | -13.8 | -24.3 | -30.4 | -23.5 | 9.7 | 8.9 | 5.1 |
| action | 13.50-18.12 | -13.3 | -24.0 | -37.5 | -23.8 | 10.5 | 10.2 | 6.3 |
| burst (dropout) | 18.12-33.07 | -13.9 | -48.7 | -29.5 | -29.5 | 15.6 | 15.6 | 10.8 |
| return | 33.07-40.99 | -14.4 | -26.4 | -37.3 | -26.1 | 11.6 | 11.2 | 7.8 |
| bowl | 40.99-45.64 | -15.4 | -26.9 | -30.5 | -25.7 | 10.3 | 10.7 | 5.1 |
| consequence | 45.64-53.19 | -14.3 | -24.8 | -37.4 | -24.6 | 10.3 | 10.1 | 3.3 |
| callback | 53.19-57.53 | -14.6 | -26.0 | -37.7 | -25.7 | 11.0 | 10.3 | 5.4 |

## Music map (original march, Bb major, 120 bpm: quarter note = footfall)
Music target per section, LU under the voice (after a -3 dB speech duck keyed from words.json): hook -9.5, setting -10.5, action -10.0, return -12.0, bowl -11.5, consequence -10.5, callback -11.0. Applied section gains (dB): hook -11.9, setting -9.3, action -7.3, return -11.8, bowl -10.6, consequence -9.4, callback -11.8, dropout -7.3.

Rides (music only, dB): 3.60-4.10 s -3.0, 17.50-18.00 s -4.0, 56.60-57.10 s -3.0 - so quiet sentence-final words stay on top and the band blooms in the gaps after them.

| time s | frame | music |
|---|---|---|
| 0.00 | 0 | hook: theme A1-A2 tutti, 7 whistlers, tuba/after-beats/snare; snare fill 3.0-3.95 under 'killed eight people.' |
| 4.45 | 134 | setting: theme A1-A2 light (glock + fife, tuba on 1/3, horns on 2/4, light snare) |
| 8.40 | 252 | full band: theme A3-A4 (cymbal) under the great vat holding thousands of barrels of porter |
| 16.00 | 480 | action: soft oompah as Crick watches the hoop, snare roll crescendo into the dead stop |
| 18.10 | 543 | DEAD STOP on the burst - music silent through the burst, the wave and the deadpan |
| 42.35 | 1270 | warm return: pad Bb - Eb/Bb - Bb - F7, soft low brass, vibes on 'Luckily, the brewery survived...' |
| 54.50 | 1635 | balloon: music-box theme A1 over the balloon analogy |
| 57.00 | 1710 | consequence: march returns soft, 6 whistlers, theme A1-A2 |
| 63.40 | 1902 | callback: relaxed swung version, laid-back vibes melody, walking pizzicato bass, brushes |
| 67.20 | 2016 | final Bb chord on 'drowned in beer', rings out, faded to silence at 67.60 |

## SFX events
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive - 6 dB (standard mix rule) + distance/intensity offsets. BEDS are integrated loudness, not reduced. 'mix LUFS' = the event's max momentary loudness in the final mix (voice stem = -13.9 LUFS integrated).

| # | time s | frame | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.000 | 0.0 | amb_farm (bed, integrated) | sky/station air: wind (hook-setting) | -29 | -29.0 | -42.9 | +0.00 |
| 2 | 4.203 | 126.1 | family_murmur | bomber crew / station murmur | -10 | -16.0 | -30.0 | +0.00 |
| 3 | 9.848 | 295.4 | warning_clank | bomber airframe clank | -7 | -13.0 | -26.9 | +0.00 |
| 4 | 14.387 | 431.6 | release_clank | flak burst wrecking the turret | -10 | -16.0 | -29.9 | +0.00 |
| 5 | 18.121 | 543.6 | amb_blast (bed, integrated) | falling wind rumble bed (spin-fall-glass) | -18 | -18.0 | -31.9 | +0.00 |
| 6 | 18.121 | 543.6 | exploded_hit | wing torn away: metal tear | -6 | -12.0 | -25.9 | +0.00 |
| 7 | 21.679 | 650.4 | house_wreck | thrown clear: wind rush | -5 | -11.0 | -24.9 | +0.00 |
| 8 | 22.381 | 671.4 | doors_smash | the long fall: rushing wind | -5 | -11.0 | -24.9 | +0.00 |
| 9 | 25.635 | 769.1 | fall_whistle | station below: train whoosh | -6 | -12.0 | -25.9 | +0.00 |
| 10 | 31.501 | 945.0 | cat_bell | glass pane clink | -16 | -22.0 | -35.9 | +0.20 |
| 11 | 31.501 | 945.0 | impact_boom | glass roof shatter, then quiet | -12 | -18.0 | -31.9 | +0.00 |
| 12 | 33.072 | 992.2 | amb_farm2 (bed, integrated) | quiet station air returns (alive-analogy-memorial) | -30 | -30.0 | -43.9 | +0.00 |
| 13 | 34.361 | 1030.8 | squeeze_creak | snow settling creak | -9 | -15.0 | -28.9 | +0.00 |
| 14 | 37.594 | 1127.8 | hands_strain | snow surface giving way whoosh | -10 | -16.0 | -29.9 | +0.00 |
| 15 | 40.993 | 1229.8 | empty_swell | breaking roof swell | -10 | -16.0 | -29.9 | +0.00 |
| 16 | 43.997 | 1319.9 | empty_pop | pane breaking pop | -5 | -11.0 | -24.9 | +0.00 |
| 17 | 45.640 | 1369.2 | chickens_gone | hospital quiet murmur | -13 | -19.0 | -33.2 | +0.00 |
| 18 | 45.640 | 1369.2 | survived_clank | airline quiet clanks | -11 | -17.0 | -30.9 | +0.00 |
| 19 | 53.186 | 1595.6 | crater_steps | footsteps by the memorial | -16 | -22.0 | -35.9 | +0.00 |
| 20 | 53.986 | 1619.6 | theatre_step | quiet footstep 2/3 by the memorial | -16 | -22.0 | -35.9 | +0.20 |
| 21 | 54.786 | 1643.6 | theatre_step | quiet footstep 3/3 by the memorial | -16 | -22.0 | -35.9 | +0.00 |
| 22 | 56.628 | 1698.8 | final_chime | soft triangle chime on the final chord | -12 | -18.0 | -31.9 | +0.30 |
