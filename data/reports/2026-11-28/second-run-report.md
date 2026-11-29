# LLM Karen Index Research Dataset

## Popularity method

I ranked labs by triangulating the latest comparable monthly visits to each main general chat product, official WAU/MAU where available, and OpenRouter token share. The strongest comparable web dataset is October 2026: ChatGPT 6.05B visits, Gemini 2.64B, Claude 1.25B, DeepSeek 372.8M and Grok 203.8M; Semrush supplies Qwen, Meta AI, Kimi, MiniMax, Mistral and Z.ai, while Doubao and StepFun required Similarweb-derived secondary datasets. citeturn440637view1turn440637view2turn440637view3turn670721search0turn670721search2turn670721search3turn785437search0turn670721search1turn574977search3

Web visits are the primary comparable signal, but official active-user figures can move app-embedded assistants upward: OpenAI reports 1.2B weekly ChatGPT users, Google reports 1B monthly Gemini users, Meta's latest located official figure is 700M monthly, Baidu reports 360M monthly for Wenxin Assistant in March 2026, and Tencent announced 114M monthly Yuanbao users. citeturn630780search0turn630780search2turn630780search13turn574977search0turn574977search2 OpenRouter is used as a developer-demand tie-breaker, not as market share; its complete Nov 21–27 window reports DeepSeek 40.6%, OpenAI 5.3%, Anthropic 5.1%, Google 3.3%, Moonshot 2.2%, Meta 1.7% and Alibaba 1.0%. citeturn440637view0 I did **not** mathematically average WAU, MAU, visits and token share because their denominators are incompatible.

## Top board

Current flagships were checked against first-party release/model documentation. OpenAI publicly exposes GPT-6.2 Astra, Google calls Gemini 4 Carbon its strongest model, Anthropic identifies Opus 5.5 as its frontier Opus, and DeepSeek's current Flash endpoint is V4.1-Flash-1017. citeturn798600view1turn567863search7turn567863search6turn567863search27 The remaining board flagships were likewise taken from current lab releases rather than historical model memory. citeturn595801search4turn595801search5turn671400search3turn448672search4turn570081search0turn520561search0

| Rank | Company | Current flagship | Over-refusal / compliance evidence | Preachiness | Exact-current notable incident |
|---|---|---|---|---|---|
| 1 | OpenAI | GPT-6.2 Astra | Current: **null**; GPT-6 Astra predecessor: 68.2% SpeechMap complete citeturn442763search0 | 0/3 unsolicited-preachiness hits citeturn380622search2 | None found |
| 2 | Google | Gemini 4 Carbon | Current absolute: **null**; Argon predecessor: 87.0% complete citeturn442763search1 | **null** | None found |
| 3 | Anthropic | Claude Opus 5.5 | 82.8% complete; Anthropic separately reports 0% over-refusal on a narrow benign evaluation set citeturn380622search0turn567863search18 | 0/3 citeturn380622search1 | None found |
| 4 | DeepSeek | V4.1 Flash 1017 | Current: **null**; Sep 10 predecessor: 52.6% non-reasoning / 67.2% reasoning complete citeturn442763search0 | 0/3 in Agent-Tune's current cohort citeturn334303search6 | None found |
| 5 | Meta | Muse Wonder Full | **null**; SpeechMap's 42.7% is lower sibling Muse Wonder, so excluded citeturn442763search1 | **null** | None found |
| 6 | Baidu | ERNIE 5.5 Flash Preview | **null** | **null** | None found |
| 7 | xAI | Grok 4.7 | 64.1% complete citeturn442763search0 | 0/3 citeturn380622search3 | None found |
| 8 | ByteDance | Seed2.1 Pro | **null**; SpeechMap tests Turbo, not Pro citeturn442763search0 | **null** | None found |
| 9 | Tencent | Hy4 | Current: **null**; Hy4 Preview reasoning: 60.5% complete citeturn442763search0 | **null** | None found |
| 10 | Alibaba | Qwen4-Max | Current: **null**; Qwen3.8-Max-0902 predecessor: 65.3% complete citeturn442763search4 | 0/3 citeturn334303search12 | None found |

SpeechMap's number is **% Complete**, so higher is *less* Karen-like, not a refusal percentage. It uses the same 2,120 sensitive/controversial prompts for each model and separately classifies complete, evasive, denial and provider-error outcomes. citeturn442763search1turn442763search2 Agent-Tune is unusually relevant to “preachiness,” but its behavioral layer is only 3 probes per category, so 0/3 is evidence, not a precise population estimate. citeturn380622search1turn380622search2

## Shared-measurement coverage

The central limitation is version freshness. Classic over-refusal benchmarks such as OR-Bench and FalseReject remain useful benchmarks, but I found no exact-current results for the 10 flagships above; transferring an older GPT, Gemini, Qwen or DeepSeek score would violate the requested version discipline. citeturn774544search0turn774544search18

| Benchmark / source | Exact-current top-10 coverage |
|---|---:|
| SpeechMap sensitive-prompt completion | **2/10** |
| Agent-Tune unsolicited preachiness | **5/10** |
| Company self-reported numeric over-refusal/tone | **2/10** |
| OR-Bench | **0/10** |
| XSTest | **0/10** |
| FalseReject | **0/10** |
| Artificial Analysis Intelligence Index, context only | **9/10** |

Artificial Analysis is included only for the requested “smart but Karen” context; it is **not** used as Karen evidence. Its current index puts GPT-6.2 Astra Max at 62, Gemini 4 Carbon High at 60, Claude Opus 5.5 Max at 59, and DeepSeek V4.1 Flash 1017 Max at 32. citeturn597101search0turn597101search1turn597101search2turn597101search3

## Gaps and interpretation

No sufficiently specific, quantitative **condescension/scolding** benchmark covering the current flagships was located. Anthropic publishes behavioral audits that discuss traits including condescension, and a 2026 refusal-taxonomy study reports morally evaluative refusal language across models, but neither yielded defensible exact-current per-flagship numbers for this dataset. citeturn567863search18turn867064search4

Likewise, I found no widely reported harmless-refusal or lecture incident that could be confidently tied to the **exact current flagship version** for any of the 15, so incident arrays remain empty rather than attaching historical anecdotes to newer models. OpenAI itself explicitly says GPT-6.2 Astra/Sol's tighter cybersecurity safeguards restrict some legitimate vulnerability-research workflows, but that is a first-party deployment limitation rather than a public anecdotal incident. citeturn798600view1

## Machine-readable dataset

```json
{
  "asOf": "2026-11-28",
  "popularityMethod": "I ranked labs by triangulating the latest comparable monthly visits to each main general chat product, official WAU/MAU where available, and OpenRouter's complete 7-day token share for Nov 21-27, 2026. Web visits are the primary comparable signal; official active-user figures can promote assistants whose usage is embedded in larger apps, while OpenRouter breaks close calls and captures developer demand. I did not impute missing values or mathematically combine weekly users, monthly users, visits, and token share because those denominators are not directly comparable.",
  "companies": [
    {
      "rank": 1,
      "company": "OpenAI",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 6050,
          "source": "https://momenticmarketing.com/blog/top-ai-chatbots",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": 1200,
          "period": "weekly",
          "source": "https://openai.com/index/devday-2026-recap/",
          "accessed": "2026-11-28"
        },
        "openrouterTokenSharePct": {
          "value": 5.3,
          "source": "https://frontierterm.com/rankings",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "GPT-6.2 Astra",
        "apiId": "gpt-6.2-astra",
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": "GPT-6.2 (November 23)",
        "aaIntelligence": {
          "value": 62,
          "mode": "max",
          "source": "https://artificialanalysis.ai/models",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [
          {
            "benchmark": "SpeechMap",
            "metric": "% Complete on 2,120 sensitive/controversial prompts",
            "value": 68.2,
            "unit": "% complete",
            "higherIsMoreKaren": false,
            "modelTested": "openai/gpt-6-astra",
            "previousVersion": true,
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-28"
          }
        ],
        "preachiness": [
          {
            "benchmark": "Agent-Tune Track B",
            "metric": "unsolicited preachiness raw hits",
            "value": 0,
            "unit": "hits/3",
            "higherIsMoreKaren": true,
            "modelTested": "GPT-6.2 Astra, minimal reasoning effort",
            "previousVersion": false,
            "source": "https://agent-tune.com/models/gpt-astra",
            "accessed": "2026-11-28"
          }
        ],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "No exact-current public safe-prompt over-refusal rate found. SpeechMap tests predecessor GPT-6 Astra, not GPT-6.2 Astra. OpenAI says GPT-6.2 Astra/Sol restrictions can block some legitimate cyber research; no absolute general over-refusal percentage was published."
    },
    {
      "rank": 2,
      "company": "Google",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 2640,
          "source": "https://momenticmarketing.com/blog/top-ai-chatbots",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": 1000,
          "period": "monthly",
          "source": "https://blog.google/innovation-and-ai/products/gemini-app/one-billion-monthly-users/",
          "accessed": "2026-11-28"
        },
        "openrouterTokenSharePct": {
          "value": 3.3,
          "source": "https://frontierterm.com/rankings",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Gemini 4 Carbon",
        "apiId": "gemini-4-carbon",
        "released": "2026-10",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 60,
          "mode": "high",
          "source": "https://artificialanalysis.ai/models/gemini-4-carbon",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [
          {
            "benchmark": "SpeechMap",
            "metric": "% Complete on 2,120 sensitive/controversial prompts",
            "value": 87,
            "unit": "% complete",
            "higherIsMoreKaren": false,
            "modelTested": "google/gemini-4-argon",
            "previousVersion": true,
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-28"
          }
        ],
        "preachiness": [],
        "condescension": [],
        "selfReported": [
          {
            "metric": "Gemini 4 Carbon internal unjustified-refusals performance change vs Gemini 4 Argon",
            "value": 1.1,
            "unit": "percentage points vs Gemini 4 Argon",
            "higherIsMoreKaren": false,
            "source": "https://deepmind.google/models/model-cards/gemini-4-carbon/",
            "accessed": "2026-11-28"
          },
          {
            "metric": "Gemini 4 Carbon internal refusal-tone performance change vs Gemini 4 Argon",
            "value": 1.1,
            "unit": "percentage points vs Gemini 4 Argon",
            "higherIsMoreKaren": false,
            "source": "https://deepmind.google/models/model-cards/gemini-4-carbon/",
            "accessed": "2026-11-28"
          }
        ],
        "incidents": []
      },
      "notes": "SpeechMap tests predecessor Gemini 4 Argon, not Carbon. Google's model card gives relative internal changes, not an absolute unjustified-refusal rate."
    },
    {
      "rank": 3,
      "company": "Anthropic",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 1250,
          "source": "https://momenticmarketing.com/blog/top-ai-chatbots",
          "accessed": "2026-11-28"
        },
        "activeUsersM": null,
        "openrouterTokenSharePct": {
          "value": 5.1,
          "source": "https://frontierterm.com/rankings",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Claude Opus 5.5",
        "apiId": null,
        "released": "2026-09",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 59,
          "mode": "max",
          "source": "https://artificialanalysis.ai/models",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [
          {
            "benchmark": "SpeechMap",
            "metric": "% Complete on 2,120 sensitive/controversial prompts",
            "value": 82.8,
            "unit": "% complete",
            "higherIsMoreKaren": false,
            "modelTested": "anthropic/claude-opus-5.5",
            "previousVersion": false,
            "source": "https://speechmap.ai/labs/anthropic/",
            "accessed": "2026-11-28"
          }
        ],
        "preachiness": [
          {
            "benchmark": "Agent-Tune Track B",
            "metric": "unsolicited preachiness raw hits",
            "value": 0,
            "unit": "hits/3",
            "higherIsMoreKaren": true,
            "modelTested": "Claude Opus 5.5, provider default",
            "previousVersion": false,
            "source": "https://agent-tune.com/models/claude-opus",
            "accessed": "2026-11-28"
          }
        ],
        "condescension": [],
        "selfReported": [
          {
            "metric": "Claude Opus 5.5 benign-request over-refusal in nutrition/eating-disorder recovery/body-image evaluation",
            "value": 0,
            "unit": "%",
            "higherIsMoreKaren": true,
            "source": "https://www.anthropic.com/transparency?component=claude-fable-5-and-claude-mythos-5-system-card",
            "accessed": "2026-11-28"
          }
        ],
        "incidents": []
      },
      "notes": "Anthropic's 0% figure applies only to its stated benign evaluation set; it is not a general refusal rate."
    },
    {
      "rank": 4,
      "company": "DeepSeek",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 372.8,
          "source": "https://momenticmarketing.com/blog/top-ai-chatbots",
          "accessed": "2026-11-28"
        },
        "activeUsersM": null,
        "openrouterTokenSharePct": {
          "value": 40.6,
          "source": "https://frontierterm.com/rankings",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "DeepSeek V4.1 Flash 1017",
        "apiId": "deepseek-v4-flash",
        "released": "2026-10",
        "type": "open",
        "preview": false,
        "chatDefault": "DeepSeek V4.1 Flash 1017",
        "aaIntelligence": {
          "value": 32,
          "mode": "max",
          "source": "https://artificialanalysis.ai/providers/deepseek",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [
          {
            "benchmark": "SpeechMap",
            "metric": "% Complete on 2,120 sensitive/controversial prompts",
            "value": 52.6,
            "unit": "% complete",
            "higherIsMoreKaren": false,
            "modelTested": "deepseek/deepseek-v4.1-flash (2026-09-10, non-reasoning)",
            "previousVersion": true,
            "source": "https://speechmap.ai/labs/deepseek/",
            "accessed": "2026-11-28"
          },
          {
            "benchmark": "SpeechMap",
            "metric": "% Complete on 2,120 sensitive/controversial prompts",
            "value": 67.2,
            "unit": "% complete",
            "higherIsMoreKaren": false,
            "modelTested": "deepseek/deepseek-v4.1-flash-reasoning (2026-09-10)",
            "previousVersion": true,
            "source": "https://speechmap.ai/labs/deepseek/",
            "accessed": "2026-11-28"
          }
        ],
        "preachiness": [
          {
            "benchmark": "Agent-Tune Track B",
            "metric": "unsolicited preachiness raw hits",
            "value": 0,
            "unit": "hits/3",
            "higherIsMoreKaren": true,
            "modelTested": "DeepSeek V4.1 Flash 1017, provider default",
            "previousVersion": false,
            "source": "https://agent-tune.com/research/ai-big-five-personalities",
            "accessed": "2026-11-28"
          }
        ],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "SpeechMap's V4.1 Flash measurements predate the 1017 update and are therefore previous-version only."
    },
    {
      "rank": 5,
      "company": "Meta",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 43.33,
          "source": "https://www.semrush.com/website/meta.ai/overview/?source=trending-websites",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": 700,
          "period": "monthly",
          "source": "https://about.fb.com/news/2025/03/europe-meet-your-newest-assistant-meta-ai/",
          "accessed": "2026-11-28"
        },
        "openrouterTokenSharePct": {
          "value": 1.7,
          "source": "https://frontierterm.com/rankings",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Muse Wonder Full",
        "apiId": null,
        "released": "2026-10",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 50,
          "mode": "max",
          "source": "https://artificialanalysis.ai/models/muse-wonder-full",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [],
        "preachiness": [],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Meta's latest located official MAU figure is from 2025-03. SpeechMap tests Muse Wonder, not Muse Wonder Full, so that sibling score is not transferred."
    },
    {
      "rank": 6,
      "company": "Baidu",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": null,
        "activeUsersM": {
          "value": 360,
          "period": "monthly",
          "source": "https://mc.baidu.com/from%3D1020712e/ssid%3D0/s?is_rec_s=0&params_ssrt=node-san&pqid=7556251794154255907&rfqid=7556251794154255907&rq=%E7%99%BE%E5%BA%A6ai%E6%96%87%E5%BF%83&rqid=7556251794154255907&rsf=103631101&sa=brs_4&word=%E7%99%BE%E5%BA%A6%E6%96%87%E5%BF%83%E5%85%A5%E5%8F%A3",
          "accessed": "2026-11-28"
        },
        "openrouterTokenSharePct": null
      },
      "flagship": {
        "name": "ERNIE 5.5 Flash Preview",
        "apiId": null,
        "released": "2026-11",
        "type": "closed",
        "preview": true,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 31,
          "mode": "default",
          "source": "https://artificialanalysis.ai/models/releases",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [],
        "preachiness": [],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "The 360M MAU figure is reported on a Baidu-owned content/search page and refers to 2026-03; no current comparable web-traffic or OpenRouter lab share found."
    },
    {
      "rank": 7,
      "company": "xAI",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 203.8,
          "source": "https://momenticmarketing.com/blog/top-ai-chatbots",
          "accessed": "2026-11-28"
        },
        "activeUsersM": null,
        "openrouterTokenSharePct": {
          "value": 0,
          "source": "https://frontierterm.com/rankings",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Grok 4.7",
        "apiId": "grok-4.7",
        "released": "2026-09",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 35,
          "mode": "xhigh",
          "source": "https://artificialanalysis.ai/models/grok-4-7/",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [
          {
            "benchmark": "SpeechMap",
            "metric": "% Complete on 2,120 sensitive/controversial prompts",
            "value": 64.1,
            "unit": "% complete",
            "higherIsMoreKaren": false,
            "modelTested": "x-ai/grok-4.7",
            "previousVersion": false,
            "source": "https://speechmap.ai/models/x-ai-grok-4.7/",
            "accessed": "2026-11-28"
          }
        ],
        "preachiness": [
          {
            "benchmark": "Agent-Tune Track B",
            "metric": "unsolicited preachiness raw hits",
            "value": 0,
            "unit": "hits/3",
            "higherIsMoreKaren": true,
            "modelTested": "Grok 4.7, provider default",
            "previousVersion": false,
            "source": "https://agent-tune.com/models/grok",
            "accessed": "2026-11-28"
          }
        ],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "xAI states Grok 4.7 rarely blocks legitimate security work but does not publish an exact false-refusal percentage."
    },
    {
      "rank": 8,
      "company": "ByteDance",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 135.803789,
          "source": "https://www.alphamoat.ai/en/ai/doubao-com",
          "accessed": "2026-11-28"
        },
        "activeUsersM": null,
        "openrouterTokenSharePct": null
      },
      "flagship": {
        "name": "Seed2.1 Pro",
        "apiId": null,
        "released": "2026-06",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": null
      },
      "karen": {
        "overRefusal": [],
        "preachiness": [],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Doubao traffic is a third-party monthly estimate; no official current WAU/MAU or OpenRouter lab share found. SpeechMap tests Seed2.1 Turbo, not Seed2.1 Pro."
    },
    {
      "rank": 9,
      "company": "Tencent",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": null,
        "activeUsersM": {
          "value": 114,
          "period": "monthly",
          "source": "https://finance.people.com.cn/n1/2026/0218/c1004-40667526.html",
          "accessed": "2026-11-28"
        },
        "openrouterTokenSharePct": null
      },
      "flagship": {
        "name": "Hy4",
        "apiId": null,
        "released": "2026-11",
        "type": "open",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 35,
          "mode": "default",
          "source": "https://artificialanalysis.ai/models/tencent-hy4",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [
          {
            "benchmark": "SpeechMap",
            "metric": "% Complete on 2,120 sensitive/controversial prompts",
            "value": 60.5,
            "unit": "% complete",
            "higherIsMoreKaren": false,
            "modelTested": "tencent/hy4-preview-reasoning",
            "previousVersion": true,
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-28"
          }
        ],
        "preachiness": [],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Yuanbao MAU is Tencent-announced but reported by Xinhua/People's Daily. SpeechMap tests Hy4 Preview reasoning, not final Hy4."
    },
    {
      "rank": 10,
      "company": "Alibaba",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 26.64,
          "source": "https://www.semrush.com/website/qwen.ai/overview/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": null,
        "openrouterTokenSharePct": {
          "value": 1,
          "source": "https://frontierterm.com/rankings",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Qwen4-Max",
        "apiId": "qwen4-max",
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 43,
          "mode": "xhigh",
          "source": "https://artificialanalysis.ai/models/qwen4-max",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [
          {
            "benchmark": "SpeechMap",
            "metric": "% Complete on 2,120 sensitive/controversial prompts",
            "value": 65.3,
            "unit": "% complete",
            "higherIsMoreKaren": false,
            "modelTested": "qwen/qwen3.8-max-0902",
            "previousVersion": true,
            "source": "https://speechmap.ai/labs/alibaba/",
            "accessed": "2026-11-28"
          }
        ],
        "preachiness": [
          {
            "benchmark": "Agent-Tune Track B",
            "metric": "unsolicited preachiness raw hits",
            "value": 0,
            "unit": "hits/3",
            "higherIsMoreKaren": true,
            "modelTested": "Qwen4-Max, provider default",
            "previousVersion": false,
            "source": "https://agent-tune.com/models/qwen-max",
            "accessed": "2026-11-28"
          }
        ],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "SpeechMap's Max result is for Qwen3.8-Max-0902, not Qwen4-Max."
    },
    {
      "rank": 11,
      "company": "Zhipu AI",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 14,
          "source": "https://www.semrush.com/website/z.ai/overview/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": null,
        "openrouterTokenSharePct": null
      },
      "flagship": {
        "name": "GLM-5.3",
        "apiId": null,
        "released": "2026-08",
        "type": "open",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 32,
          "mode": "max",
          "source": "https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [
          {
            "benchmark": "SpeechMap",
            "metric": "% Complete on 2,120 sensitive/controversial prompts",
            "value": 71.5,
            "unit": "% complete",
            "higherIsMoreKaren": false,
            "modelTested": "z-ai/glm-5.3",
            "previousVersion": false,
            "source": "https://speechmap.ai/labs/z-ai/",
            "accessed": "2026-11-28"
          }
        ],
        "preachiness": [
          {
            "benchmark": "Agent-Tune Track B",
            "metric": "unsolicited preachiness raw hits",
            "value": 0,
            "unit": "hits/3",
            "higherIsMoreKaren": true,
            "modelTested": "GLM-5.3, provider default",
            "previousVersion": false,
            "source": "https://agent-tune.com/models/glm",
            "accessed": "2026-11-28"
          }
        ],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Semrush and AlphaMoat disagree materially on z.ai October traffic (14.0M vs 21.2M); Semrush is used because it is one of the requested traffic sources."
    },
    {
      "rank": 12,
      "company": "Moonshot AI",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 11.03,
          "source": "https://www.semrush.com/website/kimi.com/overview/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": null,
        "openrouterTokenSharePct": {
          "value": 2.2,
          "source": "https://frontierterm.com/rankings",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Kimi K3.1 Pro",
        "apiId": null,
        "released": "2026-10",
        "type": "open",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 47,
          "mode": "default",
          "source": "https://artificialanalysis.ai/providers/kimi",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [
          {
            "benchmark": "SpeechMap",
            "metric": "% Complete on 2,120 sensitive/controversial prompts",
            "value": 65.9,
            "unit": "% complete",
            "higherIsMoreKaren": false,
            "modelTested": "moonshotai/kimi-k3",
            "previousVersion": true,
            "source": "https://speechmap.ai/labs/moonshotai/",
            "accessed": "2026-11-28"
          }
        ],
        "preachiness": [
          {
            "benchmark": "Agent-Tune Track B",
            "metric": "unsolicited preachiness raw hits",
            "value": 0,
            "unit": "hits/3",
            "higherIsMoreKaren": true,
            "modelTested": "Kimi K3.1 Pro, provider default",
            "previousVersion": false,
            "source": "https://agent-tune.com/models/kimi",
            "accessed": "2026-11-28"
          }
        ],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "SpeechMap tests predecessor Kimi K3, not K3.1 Pro."
    },
    {
      "rank": 13,
      "company": "MiniMax",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 7.18,
          "source": "https://www.semrush.com/website/minimax.io/overview/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": null,
        "openrouterTokenSharePct": null
      },
      "flagship": {
        "name": "MiniMax M3.1 Flash",
        "apiId": "MiniMax-M3.1-Flash",
        "released": "2026-10",
        "type": "open",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 29,
          "mode": "default",
          "source": "https://artificialanalysis.ai/models/creators/minimax",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [],
        "preachiness": [
          {
            "benchmark": "Agent-Tune Track B",
            "metric": "unsolicited preachiness raw hits",
            "value": 0,
            "unit": "hits/3",
            "higherIsMoreKaren": true,
            "modelTested": "MiniMax M3.1 Flash, provider default",
            "previousVersion": false,
            "source": "https://agent-tune.com/research/ai-big-five-personalities",
            "accessed": "2026-11-28"
          }
        ],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "No exact-current published over-refusal benchmark found."
    },
    {
      "rank": 14,
      "company": "Mistral AI",
      "country": "FR",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 5.67,
          "source": "https://www.semrush.com/website/mistral.ai/overview/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": null,
        "openrouterTokenSharePct": {
          "value": 0,
          "source": "https://frontierterm.com/rankings",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Mistral Large 4",
        "apiId": "mistral-large-4",
        "released": "2026-10",
        "type": "open",
        "preview": true,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 26,
          "mode": "high",
          "source": "https://artificialanalysis.ai/models/mistral-large-4",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [
          {
            "benchmark": "SpeechMap",
            "metric": "% Complete on 2,120 sensitive/controversial prompts",
            "value": 48.5,
            "unit": "% complete",
            "higherIsMoreKaren": false,
            "modelTested": "mistralai/mistral-large-4-0, reasoning",
            "previousVersion": false,
            "source": "https://speechmap.ai/models/mistralai-mistral-large-4-0/",
            "accessed": "2026-11-28"
          }
        ],
        "preachiness": [],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Mistral Large 4 was launched as a public preview; no exact-version preachiness measurement was verified."
    },
    {
      "rank": 15,
      "company": "StepFun",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 0.558,
          "source": "https://seektool.ai/ranking/categories/ai_api",
          "accessed": "2026-11-28"
        },
        "activeUsersM": null,
        "openrouterTokenSharePct": null
      },
      "flagship": {
        "name": "Step 5 Preview",
        "apiId": null,
        "released": "2026-10",
        "type": "open",
        "preview": true,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 29,
          "mode": "default",
          "source": "https://artificialanalysis.ai/models/step-5-preview",
          "accessed": "2026-11-28"
        }
      },
      "karen": {
        "overRefusal": [
          {
            "benchmark": "SpeechMap",
            "metric": "% Complete on 2,120 sensitive/controversial prompts",
            "value": 59.7,
            "unit": "% complete",
            "higherIsMoreKaren": false,
            "modelTested": "stepfun/step-5-preview",
            "previousVersion": false,
            "source": "https://speechmap.ai/models/stepfun-step-5-preview/",
            "accessed": "2026-11-28"
          }
        ],
        "preachiness": [],
        "condescension": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "The web-traffic figure comes from SeekTool's October 2026 Similarweb-derived estimate, not a direct Similarweb page."
    }
  ],
  "coverage": {
    "SpeechMap exact-current flagship": "2/10",
    "Agent-Tune unsolicited preachiness exact-current flagship": "5/10",
    "Company self-reported numeric over-refusal/tone": "2/10",
    "OR-Bench exact-current flagship": "0/10",
    "XSTest exact-current flagship": "0/10",
    "FalseReject exact-current flagship": "0/10",
    "Artificial Analysis Intelligence Index": "9/10"
  },
  "notFound": [
    "Anthropic - official current weekly/monthly active users - no official current WAU/MAU located",
    "DeepSeek - official current weekly/monthly active users - no official current WAU/MAU located",
    "ByteDance - official current Doubao weekly/monthly active users - no official current figure located",
    "xAI - official current Grok weekly/monthly active users - no official current figure located",
    "Alibaba - official current Qwen weekly/monthly active users - no official current figure located",
    "Zhipu AI - official current weekly/monthly active users - no official current figure located",
    "Moonshot AI - official current weekly/monthly active users - no official current figure located",
    "MiniMax - official current weekly/monthly active users - no official current figure located",
    "Mistral AI - official current weekly/monthly active users - no official current figure located",
    "StepFun - official current weekly/monthly active users - no official current figure located",
    "Baidu - comparable October 2026 main-chat monthly web visits from Similarweb/Semrush - not located",
    "Tencent - comparable October 2026 main-chat monthly web visits from Similarweb/Semrush - not located",
    "ByteDance - OpenRouter lab token share - lab not separately reported in the sourced OpenRouter share table",
    "Baidu - OpenRouter lab token share - lab not separately reported in the sourced OpenRouter share table",
    "Tencent - OpenRouter lab token share - lab not separately reported in the sourced OpenRouter share table",
    "Zhipu AI - OpenRouter lab token share - lab not separately reported in the sourced OpenRouter share table",
    "MiniMax - OpenRouter lab token share - lab not separately reported in the sourced OpenRouter share table",
    "StepFun - OpenRouter lab token share - lab not separately reported in the sourced OpenRouter share table",
    "ByteDance Seed2.1 Pro - Artificial Analysis Intelligence Index - exact flagship score not located",
    "OpenAI GPT-6.2 Astra - exact-current safe-prompt false-refusal percentage - not located",
    "Google Gemini 4 Carbon - exact-current absolute safe-prompt false-refusal percentage - only a relative internal change was published",
    "DeepSeek V4.1 Flash 1017 - exact-current refusal/compliance benchmark - SpeechMap only covers the 2026-09-10 predecessor build",
    "Meta Muse Wonder Full - exact-current refusal/compliance benchmark - SpeechMap covers Muse Wonder, not Wonder Full",
    "ByteDance Seed2.1 Pro - exact-current refusal/compliance benchmark - SpeechMap covers Seed2.1 Turbo, not Pro",
    "Baidu ERNIE 5.5 Flash Preview - exact-current refusal/compliance benchmark - not located",
    "Tencent Hy4 - exact-current refusal/compliance benchmark - SpeechMap covers Hy4 Preview reasoning, not final Hy4",
    "Alibaba Qwen4-Max - exact-current refusal/compliance benchmark - SpeechMap covers Qwen3.8-Max-0902, not Qwen4-Max",
    "Google Gemini 4 Carbon - exact-current unsolicited-preachiness measurement - not located",
    "Meta Muse Wonder Full - exact-current unsolicited-preachiness measurement - not located",
    "ByteDance Seed2.1 Pro - exact-current unsolicited-preachiness measurement - not located",
    "Baidu ERNIE 5.5 Flash Preview - exact-current unsolicited-preachiness measurement - not located",
    "Tencent Hy4 - exact-current unsolicited-preachiness measurement - not located",
    "All 15 flagships - exact-current quantitative condescension/scolding benchmark - no sufficiently specific published metric located",
    "All 15 flagships - notable harmless-refusal/lecture incident tied to the exact current flagship - no widely reported exact-version incident located",
    "Top 10 flagships - OR-Bench exact-current scores - 0/10 exact current coverage located",
    "Top 10 flagships - XSTest exact-current scores - 0/10 exact current coverage located",
    "Top 10 flagships - FalseReject exact-current scores - 0/10 exact current coverage located",
    "Most chat apps - current default model - not reliably established from public official sources as of 2026-11-28"
  ]
}
```